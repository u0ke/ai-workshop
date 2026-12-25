const form = document.querySelector("#form");
const input = document.querySelector("#question");
const answer = document.querySelector("#answer");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  answer.textContent = "Thinking...";

  const response = await fetch("/api/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question: input.value }),
  });

  const data = await response.json();
  answer.textContent = data.answer || data.error;
});
