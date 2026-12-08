# DocQuery: Chat with your PDF

Upload a PDF, ask questions, and get answers with page citations (RAG).

**Stack:** React, Vite, FastAPI, ChromaDB, Sentence Transformers, Groq

## My changes
- Question and answer history, with a clear button
- Copy answer button
- Input clears after each question
- Slow upload and chat work no longer blocks the server

## Run
Needs Python 3.11 or 3.12, Node 22.12+, and a Groq API key (https://console.groq.com/keys).

Backend:

    cd backend
    python -m venv venv
    venv\Scripts\activate          # macOS/Linux: source venv/bin/activate
    pip install -r requirements.txt
    copy .env.example .env         # macOS/Linux: cp .env.example .env
    # put your key in .env as LLM_API_KEY
    python -m uvicorn app.main:app --reload --port 8000

Frontend (second terminal):

    cd frontend
    npm install
    npm run dev

Open http://localhost:5173

## Author
Your Name

## Credits
Based on [ai-document-assistant](https://github.com/abiraloui/ai-document-assistant) by Abir Aloui (MIT License).
