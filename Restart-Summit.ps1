param([switch]$NoBrowser)
$ErrorActionPreference='Stop'
$base='http://127.0.0.1:4317'
try {
 $node=(Get-Command node.exe -ErrorAction SilentlyContinue).Source
 if(!$node){$node=Join-Path ((Get-AppxPackage OpenAI.CodexPrimaryRuntime* | Sort-Object Version -Descending | Select-Object -First 1).InstallLocation) 'dependencies\node\bin\node.exe'}
 if(!(Test-Path -LiteralPath $node)){throw 'Install Node.js 22 or newer.'}
 $file=Join-Path $PSScriptRoot 'server.cjs'
 if(!(Test-Path -LiteralPath $file)){throw 'Missing Summit server.cjs'}
 $listener=Get-NetTCPConnection -LocalPort 4317 -State Listen -ErrorAction SilentlyContinue | Where-Object LocalAddress -eq '127.0.0.1'
 if($listener){
  $proc=Get-CimInstance Win32_Process -Filter "ProcessId=$($listener.OwningProcess)"
  if($proc.Name -ne 'node.exe' -or $proc.CommandLine -notmatch 'server\.cjs"?\s*$' -or (Invoke-WebRequest "$base/" -UseBasicParsing -TimeoutSec 3).Content -notlike '*Summit*SDE Prep*'){throw 'Another app owns port 4317. Left it running.'}
  Stop-Process -Id $proc.ProcessId -ErrorAction Stop
  Wait-Process -Id $proc.ProcessId -Timeout 5 -ErrorAction SilentlyContinue
 }
 $env:PLAN_PORT='4317'
 $child=Start-Process -WindowStyle Hidden -FilePath $node -ArgumentList ('"'+$file+'"') -WorkingDirectory $PSScriptRoot -PassThru
 for($i=0;$i -lt 15;$i++){
  Start-Sleep -Milliseconds 350
  if($child.HasExited){throw 'Server exited. Check port 4317.'}
  try {$state=Invoke-RestMethod "$base/state" -TimeoutSec 2; if($state.today){break}} catch {}
 }
 if(!$state.today){throw 'Server did not respond.'}
 if(!$NoBrowser){Start-Process "$base/"}
 Write-Output "Summit ready. PID $($child.Id)"
} catch {
 if($NoBrowser){throw}
 (New-Object -ComObject WScript.Shell).Popup($_.Exception.Message,0,'Summit restart failed',16)
 exit 1
}
