const response = await fetch(
  "https://generativelanguage.googleapis.com/v1beta/interactions",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GEMINI_API_KEY,
    },
    body: JSON.stringify({
      model: "gemini-3.5-flash-lite",
      input: "What is an API? Answer in one sentence.",
      store: false,
    }),
  },
);

console.log("Status:", response.status);
console.log(JSON.stringify(await response.json(), null, 2));
