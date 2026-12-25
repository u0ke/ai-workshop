import express from "express";

const app = express();
app.use(express.json());
app.use(express.static("public"));

const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/interactions";

app.post("/api/ask", async (req, res) => {
  const question = req.body.question;

  const response = await fetch(GEMINI_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GEMINI_API_KEY,
    },
    body: JSON.stringify({
      model: "gemini-3.5-flash-lite",
      input: question,
      store: false,
    }),
  });

  const data = await response.json();
  const output = data.steps.find((step) => step.type === "model_output");
  res.json({ answer: output.content[0].text });
});

app.listen(3000, () => console.log("Open http://localhost:3000"));
