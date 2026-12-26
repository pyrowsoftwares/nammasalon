const { onRequest } = require('firebase-functions/v2/https');
const { defineSecret, defineString } = require('firebase-functions/params');

const instagramAccessToken = defineSecret('INSTAGRAM_ACCESS_TOKEN');
const instagramAccountId = defineString('INSTAGRAM_ACCOUNT_ID', {
  default: '17841478349500110',
});

const CACHE_TTL_MS = 15 * 60 * 1000;
let cachedPayload = null;
let cachedAt = 0;

/**
 * Proxies and caches recent media from Instagram Graph API (Unified Login)
 * so the access token never leaves the server.
 */
exports.instagramFeed = onRequest(
  {
    cors: true,
    secrets: [instagramAccessToken],
  },
  async (req, res) => {
    if (req.method !== 'GET') {
      res.status(405).json({ error: 'Method not allowed' });
      return;
    }

    const now = Date.now();
    if (cachedPayload && now - cachedAt < CACHE_TTL_MS) {
      res.set('Cache-Control', 'public, max-age=900');
      res.status(200).json(cachedPayload);
      return;
    }

    const token = instagramAccessToken.value();
    if (!token) {
      res.status(500).json({ error: 'INSTAGRAM_ACCESS_TOKEN is not configured' });
      return;
    }

    const accountId = instagramAccountId.value();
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
        res.status(502).json({ error: 'Failed to fetch Instagram media' });
        return;
      }

      const data = await response.json();
      cachedPayload = { data: Array.isArray(data?.data) ? data.data : [] };
      cachedAt = now;

      res.set('Cache-Control', 'public, max-age=900');
      res.status(200).json(cachedPayload);
    } catch (err) {
      console.error('Instagram API request failed:', err);
      res.status(502).json({ error: 'Instagram API request failed' });
    }
  }
);
