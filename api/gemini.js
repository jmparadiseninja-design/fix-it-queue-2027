export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({error:'POST only'});
  const prompt = req.body?.prompt || '';
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({error:'No key in Vercel'});
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=' + key, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({contents:[{parts:[{text: prompt}]}]})
  });
  const data = await r.json();
  return res.status(200).json(data);
}
