const express = require("express");
const router = express.Router();

const OpenAI = require("openai");
const getSystemMetrics = require("../services/monitor");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.get("/", async (req, res) => {
  try {
    const metrics = await getSystemMetrics();

    const prompt = `
You are a system monitoring assistant.

Analyze these system metrics and write a concise health summary (3-4 sentences).

Metrics:
${JSON.stringify(metrics, null, 2)}

Mention:
- CPU health
- Memory health
- Disk health
- Network activity
- Overall system health

Keep it professional and concise.
`;

    const response = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.3,
    });

    res.json({
      status: "Healthy",
      summary: response.choices[0].message.content,
      metrics,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;