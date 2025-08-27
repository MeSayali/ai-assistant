const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();

const PORT = process.env.PORT || 5000;


// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// Configure Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// AI Assistant Route
app.post("/api/assistant", async (req, res) => {
  try {
    const { task, userInput } = req.body;
    let prompt = "";

    if (task === "qa") {
      prompt = `Answer this question clearly:\n${userInput}`;
    } else if (task === "summary") {
      prompt = `Summarize the following text in 3-4 sentences:\n${userInput}`;
    } else if (task === "creative") {
      prompt = `Generate a creative response:\n${userInput}`;
    } else {
      prompt = userInput;
    }

    // Using Gemini
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);

    res.json({ result: result.response.text() });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
