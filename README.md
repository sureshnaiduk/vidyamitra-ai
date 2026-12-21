# VidyaMitra AI Tutor (ASP.NET Core + React)

An AI Tutor web application for Maths and Science in local Indian languages (defaulting to Telugu, with Hindi, Tamil, Kannada, Malayalam, and English support).

## How to Run

### 1. Development Mode (Two Terminals)
Terminal 1 (Backend):
```bash
dotnet run --urls http://localhost:5000
```

Terminal 2 (Frontend):
```bash
cd ClientApp
npm install
npm run dev
```
Open http://localhost:5173 in your browser.

### 2. Single-Server Production Build
```bash
cd ClientApp
npm install
npm run build
cd ..
dotnet run
```

### 3. Enable Live AI Tutoring
Add your Gemini API key in `appsettings.json` under `AI:GeminiApiKey`.
