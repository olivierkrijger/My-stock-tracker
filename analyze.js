export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { stockName, symbol } = req.body;
  if (!stockName || !symbol) {
    return res.status(400).json({ error: "Missing stockName or symbol" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "API key not configured" });
  }

  const prompt = `You are a friendly stock information assistant for beginner investors.
Search the web for the latest news and analyst opinions on ${stockName} (ticker: ${symbol}).

Return ONLY a valid JSON object — no markdown, no backticks, no text outside the JSON.
Use exactly these keys:
{
  "summary": "2-3 sentence plain English overview of the company right now",
  "bigNews": "The most important recent news or upcoming project/event in 1-2 sentences",
  "analystView": "What professional analysts think — average rating, price targets, general consensus, in plain language",
  "investorSentiment": "What retail and institutional investors seem to feel about this stock right now",
  "watchOut": "One key risk or thing to keep an eye on, explained simply",
  "verdict": "BULLISH or NEUTRAL or BEARISH — based purely on current analyst consensus",
  "verdictReason": "One plain sentence explaining why analysts feel this way"
}`;

  try {
    // Use Gemini 2.0 Flash with Google Search grounding for live data
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          tools: [{ google_search: {} }],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 1024,
          }
        })
      }
    );

    const data = await response.json();

    if (data.error) {
      return res.status(500).json({ error: data.error.message });
    }

    const rawText = data.candidates?.[0]?.content?.parts
      ?.filter(p => p.text)
      ?.map(p => p.text)
      ?.join("") || "";

    const clean = rawText.replace(/```json|```/g, "").trim();

    // Extract JSON object from response
    const jsonMatch = clean.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return res.status(500).json({ error: "Could not parse response" });
    }

    const parsed = JSON.parse(jsonMatch[0]);
    return res.status(200).json(parsed);

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to fetch analysis. Please try again." });
  }
}
