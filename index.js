const express = require("express");
const axios = require("axios");

const app = express();
const port = process.env.PORT || 3000;

// Replace with your Gemini API key
const GEMINI_API_KEY = "AIzaSyDj9o1hPVu3glnnhsjEc5nY9At26wmUwhE";
const GEMINI_MODEL = "gemini-2.5-flash";

app.use(express.json());

// POST /chat endpoint
app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message || "";

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        contents: [{ role: "user", parts: [{ text: userMessage }] }]
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": GEMINI_API_KEY
        }
      }
    );

    const reply = response.data.candidates?.[0]?.content?.parts?.[0]?.text || "No reply";
    res.json({ reply });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
