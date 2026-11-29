// Starts a try-on job at FASHN. The API key stays here on the server (env var FASHN_API_KEY).
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const key = process.env.FASHN_API_KEY;
  if (!key) return res.status(500).json({ error: 'Server is missing FASHN_API_KEY' });
  const { model_image, garment_image, category } = req.body || {};
  if (!model_image || !garment_image) return res.status(400).json({ error: 'model_image and garment_image are required' });
  try {
    const r = await fetch('https://api.fashn.ai/v1/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
      body: JSON.stringify({
        model_name: 'tryon-v1.6',
        inputs: { model_image, garment_image, category: category || 'auto' }
      })
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || d.error || !d.id) {
      const msg = typeof d.error === 'string' ? d.error : (d.error && d.error.message) || ('FASHN error ' + r.status);
      return res.status(r.ok ? 502 : r.status).json({ error: msg });
    }
    return res.status(200).json({ id: d.id });
  } catch (e) {
    return res.status(502).json({ error: 'Could not reach FASHN: ' + e.message });
  }
};
