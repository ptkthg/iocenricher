const test = require('node:test');
const assert = require('node:assert/strict');
const { parseSlackWebhook } = require('../services/slackWebhook');

test('aceita somente webhook oficial do Slack', () => {
  assert.ok(parseSlackWebhook('https://hooks.slack.com/services/T000/B000/abcDEF123'));
});

test('recusa destinos que permitiriam SSRF', () => {
  const bad = [
    'http://hooks.slack.com/services/T000/B000/abc',
    'https://hooks.slack.com.evil.test/services/T000/B000/abc',
    'https://evil.test/https://hooks.slack.com/services/T000/B000/abc',
    'https://user@hooks.slack.com/services/T000/B000/abc',
    'https://hooks.slack.com:8443/services/T000/B000/abc',
    'https://hooks.slack.com/services/T000/B000/abc?x=1',
    'https://hooks.slack.com/services/T000/B000/abc#frag',
    'https://hooks.slack.com/other/T000/B000/abc',
    'https://127.0.0.1/services/T000/B000/abc',
    'http://169.254.169.254/latest/meta-data/',
    'file:///etc/passwd', 'not a url', '', null, undefined, 42, {},
  ];
  for (const value of bad) assert.equal(parseSlackWebhook(value), null, String(value));
});
