export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { topic, platform, vibe, niche, lang, extra, count } = req.body;

  if (!topic) return res.status(400).json({ error: 'Topic is required' });

  const platformRules = {
    'Instagram': '150-300 characters, include 5-8 relevant hashtags at the end, emojis feel natural here',
    'X (Twitter)': 'Under 260 characters total, super punchy, maximum 2 hashtags, no fluff',
    'LinkedIn': '150-400 characters, professional yet personal, 2-3 hashtags',
    'YouTube': '100-200 characters description style, soft CTA to watch or subscribe',
    'TikTok / Reels': 'Hook in the first 5 words, 80-150 chars, 3-5 trending hashtags'
  };

  const prompt = `You are a social media caption expert for Indian creators. Generate exactly ${count || 5} distinct captions.

Post topic: ${topic}
Platform: ${platform || 'Instagram'}
Tone/Vibe: ${vibe || 'Casual & relatable'}
${niche ? `Creator niche: ${niche}` : ''}
${lang ? `Write in: ${lang}` : ''}
${extra ? `Special instructions: ${extra}` : ''}

Platform rules for ${platform}: ${platformRules[platform] || '150-300 characters'}

Rules:
- Each caption must feel genuinely different in structure, hook, and opening
- Sound like a real Indian creator, not a corporate brand
- No clichés like "In today's world", "Are you ready to...", "Game changer"
- Don't number the captions
- Separate each caption with exactly "---" on its own line
- Output ONLY the ${count || 5} captions separated by --- with zero intro text or labels`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1500,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      return res.status(response.status).json({ error: err?.error?.message || 'Anthropic API error' });
    }

    const data = await response.json();
    const text = data.content?.find(b => b.type === 'text')?.text || '';
    const captions = text.split('---').map(c => c.trim()).filter(c => c.length > 15);

    if (captions.length === 0) return res.status(500).json({ error: 'No captions returned, please try again.' });

    return res.status(200).json({ captions });

  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}
