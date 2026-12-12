// Accepts only official Slack incoming-webhook URLs, so the notify route cannot be used
// to make the server call arbitrary hosts (SSRF) or internal addresses.
const WEBHOOK_PATH = /^\/services\/[A-Za-z0-9_-]+\/[A-Za-z0-9_-]+\/[A-Za-z0-9_-]+$/;

function parseSlackWebhook(value) {
  if (typeof value !== 'string' || value.length > 512) return null;
  let url;
  try { url = new URL(value); } catch { return null; }
  const official = url.protocol === 'https:'
    && url.hostname === 'hooks.slack.com'
    && !url.port && !url.username && !url.password
    && !url.search && !url.hash
    && WEBHOOK_PATH.test(url.pathname);
  return official ? url : null;
}

module.exports = { parseSlackWebhook };
