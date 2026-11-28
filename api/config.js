/**
 * OWLORA - PUBLIC SUPABASE CONFIG ENDPOINT
 * Endpoint: /api/config
 * Serves only public Supabase URL and publishable/anon key for client initialization.
 */

module.exports = function handleConfig(req, res) {
  res.writeHead(200, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Cache-Control': 'no-store, no-cache, must-revalidate'
  });

  if (req.method === 'OPTIONS') {
    res.end();
    return;
  }

  res.end(JSON.stringify({
    supabaseUrl: process.env.SUPABASE_URL || '',
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY || ''
  }));
};
