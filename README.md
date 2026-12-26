# Am I Cooked? 🔥

Enter four numbers, and a trained random forest predicts your exam score. The website then tells you how cooked you are.

Built with Python, scikit-learn, FastAPI and React. The website was built with AI assistance (Claude).

## Run it on your computer

You need **Python 3.13** and **Node.js 22.12 or newer** (from nodejs.org). Check with `python3 --version` and `node --version`.
You need two terminal windows, because the backend and the website are two separate programs.

**Terminal 1: the backend**

    cd am-i-cooked/backend
    python3 -m venv .venv
    source .venv/bin/activate
    pip install -r requirements.txt
    uvicorn main:app --reload

**Terminal 2: the website**

    cd am-i-cooked/frontend
    npm install
    npm run dev

Open http://localhost:5173. Press Ctrl+C in each terminal to stop.

Next time, skip the `venv`, `pip install` and `npm install` lines.
On Windows, use `.venv\Scripts\activate` instead of the `source` line.

## How the parts talk to each other

    React website (port 5173)
       |  POST /predict  {study_hours, attendance_percent, previous_score, sleep_hours}
       v
    FastAPI backend (port 8000): checks the numbers, builds a one-row table
       |
       v
    model.pkl: the original RandomForestRegressor predicts
       |
       v
    {"predicted_score": 84.89}  ->  React picks the verdict and the cartoon

The website never works out a score itself. "Can you save yourself?" sends a new request to the same model.

## Where things are

| File | What it does |
|---|---|
| `backend/main.py` | The API: `GET /health` and `POST /predict` |
| `backend/model.pkl` | The trained model, exactly as exported from the notebook |
| `backend/test_main.py` | Automatic checks |
| `frontend/src/App.jsx` | Decides which page to show and remembers the answers |
| `frontend/src/pages/` | The landing page, form and results |
| `frontend/src/components/Student.jsx` | The cartoon student |
| `frontend/src/components/SaveYourself.jsx` | The experiment section |
| `frontend/src/lib/api.js` | The only file that contacts the backend |
| `frontend/src/lib/verdicts.js` | **Verdict ranges and messages. Edit these here.** |
| `frontend/src/lib/fields.js` | The four questions and their jokes |
| `frontend/src/lib/shareCard.js` | Draws the downloadable picture |
| `frontend/src/styles.css` | Colours, fonts and layout |

## Run the backend checks

    cd backend
    source .venv/bin/activate
    pip install -r requirements-dev.txt
    python -m pytest

## Put it online

First put the whole `am-i-cooked` folder in a GitHub repository.

**1. Backend on Render** (render.com): New > Web Service, then choose the repository.

| Setting | Value |
|---|---|
| Root Directory | `backend` |
| Language | Python 3 |
| Build Command | `pip install -r requirements.txt` |
| Start Command | `uvicorn main:app --host 0.0.0.0 --port $PORT` |
| Environment variable | `PYTHON_VERSION` = `3.13.5` |

Do not skip `PYTHON_VERSION`: Render uses a newer Python by default, and this scikit-learn version was not made for it.
When it finishes, open `https://YOUR-BACKEND.onrender.com/health`. It should say `"model_loaded": true`.

**2. Website on Vercel** (vercel.com): New Project, then import the same repository.

| Setting | Value |
|---|---|
| Root Directory | `frontend` |
| Environment variable | `VITE_API_URL` = `https://YOUR-BACKEND.onrender.com` |

**3. Introduce them to each other.** In Render, add the environment variable
`ALLOWED_ORIGINS` = `https://YOUR-SITE.vercel.app` (no slash at the end) and let it redeploy.

On Render's free plan the backend sleeps after 15 quiet minutes, so the first prediction after that takes about a minute.
The website shows a message while it waits.

## If something goes wrong

| Problem | Likely cause |
|---|---|
| "Can't reach the prediction machine" | The backend isn't running, or `ALLOWED_ORIGINS` doesn't match the website address |
| `pip install` fails on scikit-learn | The Python version isn't 3.13 |
| "Port 5173 is already in use" | The website is already running in another terminal |

## About the model

`model.pkl` was made with scikit-learn 1.6.1, so keep that version. It was trained on 152 rows with an average error of 6 marks.
In our tests its predictions stayed between about 52 and 96, and studying more than about 9 hours made no difference.
The verdicts are jokes, not grades.
