AI Resume Evaluator

An AI web app that analyzes resumes and gives feedback
on skills, structure and improvement areas.
Internee.pk internship task.

Features:
- Upload PDF or DOCX resume
- AI analysis using Google Gemini
- Overall score and ATS score
- Skills found and missing skills
- Strengths and weaknesses
- Improvement suggestions
- Charts and PDF report download
- Works without API key (rule-based analysis)

Tools:
Python, Flask, LangChain, Gemini API,
HTML, CSS, JavaScript, Chart.js

Note: Gemini API is used instead of OpenAI API.

How to run:
1. pip install -r requirements.txt
2. Copy .env.example to .env and add your Gemini key
3. python app.py
4. Open http://127.0.0.1:5000