const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function generateSuggestions(message, tone, purpose) {
  const systemPrompt = `
You are a dating assistant. Tone: ${tone}. Purpose: ${purpose}.
Respond with 3 short, natural suggestions. Max 150 tokens each.
`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: message },
    ],
    max_tokens: 300,
    temperature: 0.7,
  });

  return completion.choices.map(c => c.message.content.trim());
}

module.exports = { generateSuggestions };
