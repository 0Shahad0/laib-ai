const DEFAULT_MODEL = "gpt-6-luna";
const API_URL = "https://api.openai.com/v1/responses";

function extractOutputText(data) {
  return (data.output || [])
    .filter((item) => item.type === "message")
    .flatMap((item) => item.content || [])
    .filter((part) => part.type === "output_text")
    .map((part) => part.text || "")
    .join("")
    .trim();
}

export async function createOpenAIResponse({
  instructions,
  input,
  maxOutputTokens = 1800,
  jsonOutput = false,
  env = process.env,
}) {
  const apiKey = env.OPENAI_API_KEY;
  const model = env.OPENAI_MODEL || DEFAULT_MODEL;

  if (!apiKey) throw new Error("OPENAI_API_KEY_MISSING");

  let response;
  const payload = {
    model,
    instructions,
    input,
    max_output_tokens: maxOutputTokens,
    store: false,
  };

  if (jsonOutput) {
    payload.text = { format: { type: "json_object" } };
  }

  try {
    response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(45000),
    });
  } catch (error) {
    console.warn("[laib-openai] request connection failed:", error.name || "network error");
    throw new Error("AI_SERVICE_UNAVAILABLE");
  }

  if (!response.ok) {
    const failure = await response.json().catch(() => ({}));
    const status = response.status;
    const code = failure.error?.code || failure.error?.type || "unknown";
    console.warn("[laib-openai] request failed:", status, code);

    if (status === 429) throw new Error("AI_RATE_LIMITED");
    if (status === 401 || status === 403) throw new Error("AI_CONFIGURATION_ERROR");
    throw new Error("AI_SERVICE_UNAVAILABLE");
  }

  const data = await response.json();
  const text = extractOutputText(data);

  if (!text) {
    const reason = data.incomplete_details?.reason;
    console.warn("[laib-openai] empty response:", data.status || "unknown", reason || "no output");
    throw new Error(reason === "max_output_tokens" ? "AI_INCOMPLETE_RESPONSE" : "AI_EMPTY_RESPONSE");
  }

  if (data.status === "incomplete") {
    console.warn("[laib-openai] incomplete response:", data.incomplete_details?.reason || "unknown");
    throw new Error("AI_INCOMPLETE_RESPONSE");
  }

  return { text, model };
}

export async function generateAIResponse(prompt, env = process.env, { maxOutputTokens = 4000 } = {}) {
  return createOpenAIResponse({
    instructions: "You generate valid, useful content for the LA'IB learning and play platform. Follow the user's task exactly. Return a JSON object only.",
    input: prompt,
    maxOutputTokens,
    jsonOutput: true,
    env,
  });
}

export async function generateOpenAIChatResponse({
  systemPrompt,
  messages,
  env = process.env,
}) {
  return createOpenAIResponse({
    instructions: systemPrompt,
    input: messages.map((message) => ({
      role: message.role,
      content: [{ type: "input_text", text: message.text }],
    })),
    maxOutputTokens: 900,
    env,
  });
}

export async function testOpenAIConnection(env = process.env) {
  return createOpenAIResponse({
    instructions: "Reply with exactly the requested text.",
    input: "Reply with exactly: LAIB AI CONNECTED",
    maxOutputTokens: 40,
    env,
  });
}
