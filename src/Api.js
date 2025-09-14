// Api.js
const API_KEY = "AIzaSyAUcEk-NPrVetN-8RypXx3p2xhHwQsOZaQ";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`;

export async function getGeminiResponse(userText) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: userText }]
        }
      ]
    })
  });

  const data = await response.json();
  return (
    data?.candidates?.[0]?.content?.parts?.[0]?.text ||
    "⚠️ No response from AI."
  );
}
