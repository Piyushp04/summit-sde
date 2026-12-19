# Summit SDE

A 90-day, six-hour daily study planner for entry-level software engineering interviews. Includes Python, algorithms, backend development, CS fundamentals, mock interviews and a focus timer.

## Run locally

Install Node.js 22 or later. Download and extract this repository, open a terminal in its folder and run:

```sh
node server.cjs
```

Open http://127.0.0.1:4317/ and keep the terminal running. Press Ctrl+C to stop. Only run one copy on that port.

The server keeps your study progress and journal in progress.json locally. Mock scores live in your browser. Videos and external readings require internet access. This independent study project is unaffiliated with the employers mentioned.

## Mochi and the focus timer

The animated skyline, train, task celebrations, pet activities and preset speech work with the standard server. Select Voice on to hear Mochi. While timing, hiding the tab can trigger a reminder even when opening a lesson. The floating timer depends on browser support.

## Optional custom English speech

Install Python 3.12 and npm, then run these commands from the repository root in the same environment used to start the server.

    npm install --prefix voicekit
    python -m pip install -r voicekit/requirements.txt
    node server.cjs

On macOS/Linux use python3. Set MOCHI_PYTHON to override the Python executable. The first custom sentence downloads Kokoro-82M from Hugging Face. Later requests use cached weights. Text is synthesized locally and converted using voicekit/mochi.npz. The conversion model was trained on audio from freesound_community-anime-cat-girl-6731.mp3 and freesound_community-anime-sounds-60614.mp3. The English voice is an approximation.
