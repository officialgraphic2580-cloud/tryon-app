// Checks a try-on job. The page calls this every 2 seconds until it is completed.
module.exports = async (req, res) => {
  const key = process.env.FASHN_API_KEY;
  if (!key) return res.status(500).json({ error: 'Server is missing FASHN_API_KEY' });
  const id = req.query && req.query.id;
  if (!id) return res.status(400).json({ error: 'id is required' });
  try {
    const r = await fetch('https://api.fashn.ai/v1/status/' + encodeURIComponent(id), {
      headers: { Authorization: 'Bearer ' + key }
    });
    const d = await r.json().catch(() => ({}));
    const err = d.error ? (typeof d.error === 'string' ? d.error : d.error.message || 'Try-on failed') : null;
    return res.status(200).json({ status: d.status || 'unknown', output: d.output || null, error: err });
  } catch (e) {
    return res.status(502).json({ error: 'Could not reach FASHN: ' + e.message });
  }
};
