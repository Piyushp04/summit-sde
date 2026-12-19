import os,sys
os.environ['OPENBLAS_NUM_THREADS']='1'
import numpy as np, soundfile as sf, pyworld as pw
from pathlib import Path
base=Path('../mochi')
fs=24000
freq=np.linspace(0,12000,513)
bands=np.geomspace(800,11500,31)-700
def analyze(path,full=False):
 y,sr=sf.read(path)
 y=np.interp(np.arange(0,len(y)-1,sr/fs),np.arange(len(y)),y)
 f,t=pw.dio(y,fs,f0_floor=225 if not full and int(path.stem)>=30 else 85,f0_ceil=880,frame_period=5.,allowed_range=.2)
 f=pw.stonemask(y,f,t,fs)
 spec=pw.cheaptrick(y,f,t,fs,fft_size=1024)
 env=np.array([np.interp(bands,freq,np.log(np.maximum(row,1e-12))) for row in spec])
 env-=env.mean(1,keepdims=True)
 feat=np.column_stack([env,np.log(np.maximum(f,90))])
 if full:return feat,spec,pw.d4c(y,f,t,fs,fft_size=1024),f
 return feat[(f>(235 if int(path.stem)>=30 else 115))&(f<850)&(spec.sum(1)>spec.sum(1).max()*.006)][::2]
def dataset(ids):return np.concatenate([analyze(base/f'{i}.wav') for i in ids])
def train():
 src=dataset(range(25))
 cat=dataset(range(30,39));jp=dataset(range(40,55))
 print('voiced frames, median F0',[(len(d),round(np.median(np.exp(d[:,-1])))) for d in (src,cat,jp)],flush=True)
 target=np.concatenate([jp,cat[::2]])
 rng=np.random.default_rng(310)
 def norm(d):return (d-d.mean(0))/(d.std(0)+.01)
 X=norm(src);Y=norm(target)
 # Soft unpaired frame alignment in speaker-normalized spectral and pitch space.
 def embed(a):
  z=a.copy();z[:,-1]*=3;z[:,24:-1]*=.45;return z
 a,b=embed(X),embed(Y)
 K=np.exp(-np.maximum(0,(a*a).sum(1)[:,None]+(b*b).sum(1)[None,:]-2*a@b.T)/7)
 v=np.ones(len(Y))
 for _ in range(32):
  u=1/(K@v+1e-14);v=1/(K.T@u+1e-14)
 P=K*v;P/=P.sum(1,keepdims=True)
 T=P@Y
 # Learn the residual conversion with a single hidden layer and Adam.
 D=T-X
 params=[rng.normal(0,.15,(32,64)),np.zeros(64),rng.normal(0,.045,(64,32)),np.zeros(32)]
 m=[0]*4;v=[0]*4
 def predict(x):return np.tanh(x@params[0]+params[1])@params[2]+params[3]
 print('initial loss',np.mean((predict(X)-D)**2),flush=True)
 for step in range(1,1601):
  idx=rng.integers(len(X),size=128);x=X[idx]
  h=np.tanh(x@params[0]+params[1]);err=(h@params[2]+params[3]-D[idx])/128
  dh=(err@params[2].T)*(1-h*h)
  for i,g in enumerate([x.T@dh,dh.sum(0),h.T@err,err.sum(0)]):
   m[i]=.9*m[i]+.1*g;v[i]=.999*v[i]+.001*g*g
   params[i]-=.003*m[i]/(1-.9**step)/(np.sqrt(v[i]/(1-.999**step))+1e-7)
 print('final loss',np.mean((predict(X)-D)**2))
 np.savez('mochi.npz',W=params[0],b=params[1],V=params[2],c=params[3],mu=src.mean(0),sd=src.std(0)+.01,tm=target.mean(0),ts=target.std(0)+.01)
def convert(path,out):
 w=np.load('mochi.npz')
 feat,spec,ap,f=analyze(path,True)
 x=np.clip((feat-w['mu'])/w['sd'],-3,3)
 pred=(x+.65*(np.tanh(x@w['W']+w['b'])@w['V']+w['c']))*w['ts']+w['tm']
 voiced=f>0
 pitch=np.exp(.13*feat[:,-1]+.87*pred[:,-1])
 f[voiced]=np.clip(pitch[voiced],155,690)
 change=np.clip(pred[:,:-1]-feat[:,:-1],-3.5,3.5)
 change[~voiced]=0
 for _ in range(3):change[1:-1]=.25*(change[:-2]+2*change[1:-1]+change[2:])
 new=spec*np.exp(.79*np.array([np.interp(freq,bands,row) for row in change]))
 new*=(spec.sum(1,keepdims=True)+1e-12)/(new.sum(1,keepdims=True)+1e-12)
 audio=pw.synthesize(f,new,ap,fs,frame_period=5.)
 sf.write(out,.87*audio/max(abs(audio).max(),.01),fs)
if __name__=='__main__':
 if sys.argv[1]=='train':train()
 elif sys.argv[1]=='batch':
  for i in range(25):convert(base/f'{i}.wav',base/f'{60+i}.wav')
 else:convert(sys.argv[1],sys.argv[2])



