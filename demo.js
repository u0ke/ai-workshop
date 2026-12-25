// Demo mode: npm run demo
// No key and no Internet needed for the AI. This file replaces the three AI APIs
// with prepared answers, in the same JSON formats.
const realFetch = globalThis.fetch;
const json = (data) => new Response(JSON.stringify(data));

globalThis.fetch = async (url, options) => {
  const body = JSON.parse(options?.body ?? "{}");
  await new Promise((done) => setTimeout(done, 800));

  if (url.includes("googleapis.com")) {
    const last = Array.isArray(body.input) ? body.input.at(-1).content[0].text : body.input;
    return json({ status: "completed", steps: [
      { type: "model_output", content: [{ type: "text", text: demo("Gemini", last) }] },
    ] });
  }
  if (url.includes("api.openai.com")) {
    return json({ output: [{ type: "message", content: [
      { type: "output_text", text: demo("OpenAI", body.input.at(-1).content) },
    ] }] });
  }
  if (url.includes("api.anthropic.com")) {
    return json({ content: [{ type: "text", text: demo("Claude", body.messages.at(-1).content) }] });
  }
  return realFetch(url, options);
};

function demo(name, question) {
  return `[Demo, ${name} format] You asked: "${question}". Add an API key to get a real answer.`;
}
