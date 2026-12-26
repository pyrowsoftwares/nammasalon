import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function instagramFeedPlugin(env) {
  const CACHE_TTL_MS = 15 * 60 * 1000;
  let cachedPayload = null;
  let cachedAt = 0;

  const handler = async (req, res, next) => {
    if (!req.url?.startsWith('/api/instagram-feed')) {
      return next();
    }

    if (req.method !== 'GET') {
      res.statusCode = 405;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Method not allowed' }));
      return;
    }

    const now = Date.now();
    if (cachedPayload && now - cachedAt < CACHE_TTL_MS) {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(cachedPayload));
      return;
    }

    const token = env.INSTAGRAM_ACCESS_TOKEN;
    const accountId = env.INSTAGRAM_ACCOUNT_ID;
    if (!token) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'INSTAGRAM_ACCESS_TOKEN is not configured' }));
      return;
    }

    const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp';
    const baseUrl = accountId
      ? `https://graph.facebook.com/v21.0/${encodeURIComponent(accountId)}/media`
      : 'https://graph.instagram.com/me/media';
    const url = `${baseUrl}?fields=${fields}&limit=12&access_token=${encodeURIComponent(token)}`;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Instagram API error:', response.status, errorText);
        res.statusCode = 502;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Failed to fetch Instagram media' }));
        return;
      }

      const data = await response.json();
      cachedPayload = { data: Array.isArray(data?.data) ? data.data : [] };
      cachedAt = now;

      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(cachedPayload));
    } catch (err) {
      console.error('Instagram API request failed:', err);
      res.statusCode = 502;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Instagram API request failed' }));
    }
  };

  return {
    name: 'instagram-feed-dev-api',
    configureServer(server) {
      server.middlewares.use(handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), instagramFeedPlugin(env)],
  };
});
