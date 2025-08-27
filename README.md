
 🤖 AI Assistant – Node.js + Gemini API

An **AI-powered Assistant** built with **Node.js, Express, and Google Gemini API**.
It can answer questions, summarize text, and generate creative content.
The project demonstrates **Prompt Engineering + Web Development** in action.

---

Features

 ✅ Answer Questions → Ask factual questions (e.g., *“What is the capital of India?”*).
 ✅ Summarize Text → Paste any paragraph/article and get a short summary.
 ✅ Creative Mode → Generate poems, stories, or ideas based on prompts.
 ✅ Interactive UI → Smooth animations & realistic chat-like interface.
 ✅ Secure Backend → Protects your Gemini API Key with `.env` file.

---

 Tech Stack

* Frontend:HTML, CSS, JavaScript
* Backend: Node.js, Express.js
* AI Model: Google Gemini API (`@google/generative-ai`)
* Other Tools: dotenv, body-parser, cors

---

Project Structure

```
ai-assistant/
│── public/
│   ├── index.html     # Frontend UI
│   ├── style.css      # Styling & animations
│   ├── script.js      # Frontend logic (fetch → backend)
│
│── server.js          # Express backend
│── package.json       # Project dependencies & scripts
│── .env               # API key (not uploaded to GitHub)
│── .gitignore         # Ignore node_modules + .env
│── README.md          # Project documentation
```

---

⚙️ Installation & Setup

1️⃣ Clone the repository

```bash
git clone https://github.com/<your-username>/ai-assistant.git
cd ai-assistant
```

2️⃣ Install dependencies

```bash
npm install
```
3️⃣ Configure Environment Variables

Create a `.env` file in the root folder:

```
GEMINI_API_KEY=your_api_key_here
```

4️⃣ Run locally

```bash
npm run dev
```

Server will run at  `http://localhost:5000`

 Deployment (Render)

1. Push your code to GitHub.
2. Go to [Render](https://render.com) → Create New → Web Service.
3. Connect your repo, set Start Command as:

   ```bash
   npm start
   ```
4. Add environment variable in Render:

    `GEMINI_API_KEY = your_api_key_here`
5. Deploy → Get your live URL 


 Demo Preview

* Ask Question:"What is the capital of India?" → New Delhi 🇮🇳
* Summarize Text:Paste long text → AI returns a short summary.
* Creative Mode:"Write a poem about rain" → AI generates poetry 

License

This project is licensed under the **ISC License**.
Free to use, modify, and learn from.

Author
Sayali Pawar
Computer Engineering Student @ PICT | Passionate about AI & Web Development

