# CRAZYVERSE

A Flask + HTML/CSS/JS game hub with 15 switchable themes. **Crazy Race** is fully playable; the other four games are scaffolded.

## Run (Windows PowerShell)
```
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python run.py
```
Open http://127.0.0.1:5000

## Play
Register/login, pick a theme from the top bar, open **Games -> Crazy Race**. Steer with arrow keys / A D / tap. Scores save when logged in and appear on the leaderboard.

## Tests
`pytest tests`
