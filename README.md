# AI Resume Evaluator
Flask app that scores PDF/DOCX resumes with Google Gemini (LangChain prompt), with a rule-based fallback.

## Run locally
1. Install Python 3.10-3.13.
2. `pip install -r requirements.txt`
3. Copy `.env.example` to `.env` and add your key (optional).
4. `python app.py`, then open http://127.0.0.1:5000

## Free Gemini key
1. Open https://aistudio.google.com/apikey and sign in.
2. Click "Create API key", copy it into `GEMINI_API_KEY` in `.env`.
Free tier limits apply. Never commit `.env`.

## Deploy on Render
1. Push this folder to a GitHub repo.
2. On render.com: New > Web Service > select the repo.
3. Build: `pip install -r requirements.txt`. Start: `gunicorn app:app --timeout 90`
4. Add environment variables GEMINI_API_KEY, SECRET_KEY, PYTHON_VERSION=3.12.8
5. Deploy. History is per browser and is lost when a free instance restarts or redeploys.

## Notes
- gemini-1.5-flash has been retired, so the default is `gemini-flash-latest`. Change it with GEMINI_MODEL.
- google-generativeai is deprecated by Google; `google-genai` is its successor.
