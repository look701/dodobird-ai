export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { messages } = req.body;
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
        max_tokens: 1000,
        system: '당신은 친절하고 도움이 되는 AI 어시스턴트입니다. 한국어로 대화합니다.',
        messages
      })
    });
    const data = await response.json();
    const reply = data.content?.map(b => b.text || '').join('') || '응답 없음';
    res.status(200).json({ reply });
  } catch (e) {
    res.status(500).json({ error: '서버 오류' });
  }
}
