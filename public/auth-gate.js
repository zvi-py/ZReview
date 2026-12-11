/**
 * ZReview — Verify You Are Human Gate (Frosted Glass)
 * Copyright (c) 2026 Zaveriya. All Rights Reserved.
 */
(function () {
  'use strict';

  var FLAG_COOKIE = 'zreview_hv=1';
  var SESSION_KEY = 'zreview_human_verified_until';

  try {
    var ua = (navigator && navigator.userAgent) || '';
    if (/LinkedInBot|Twitterbot|WhatsApp|TelegramBot|Discordbot|Slackbot/i.test(ua)) {
      return;
    }
  } catch (e) {}

  function isVerified() {
    try {
      if (document.cookie && document.cookie.indexOf(FLAG_COOKIE) !== -1) {
        return true;
      }
    } catch (e) {}
    try {
      var until = Number(sessionStorage.getItem(SESSION_KEY) || '0');
      if (until > Date.now()) return true;
    } catch (e) {}
    return false;
  }

  if (isVerified()) return;

  var style = document.createElement('style');
  style.id = 'zavi-human-gate-style';
  style.textContent = [
    'html.zavi-human-locked, body.zavi-human-locked { overflow: hidden !important; height: 100% !important; }',
    '#zavi-human-gate { position: fixed !important; inset: 0 !important; z-index: 2147483647 !important; background: radial-gradient(900px 520px at 20% 15%, rgba(255,255,255,0.08), transparent 60%), radial-gradient(760px 520px at 85% 85%, rgba(255,255,255,0.06), transparent 65%), rgba(13, 15, 20, 0.74) !important; backdrop-filter: blur(32px) saturate(160%) !important; -webkit-backdrop-filter: blur(32px) saturate(160%) !important; display: flex !important; align-items: center !important; justify-content: center !important; padding: 20px !important; font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important; }',
    '#zavi-human-card { width: 100% !important; max-width: 410px !important; border-radius: 22px !important; border: 1px solid rgba(255, 255, 255, 0.22) !important; background: linear-gradient(155deg, rgba(255, 255, 255, 0.13) 0%, rgba(255, 255, 255, 0.04) 100%) !important; backdrop-filter: blur(36px) saturate(160%) !important; -webkit-backdrop-filter: blur(36px) saturate(160%) !important; padding: 32px 28px 26px !important; box-shadow: 0 32px 84px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.34) !important; color: #FFFFFF !important; text-align: left !important; }',
    '.zavi-hg-top { display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 10px !important; margin-bottom: 22px !important; }',
    '.zavi-hg-brand { font-size: 17px !important; font-weight: 700 !important; color: #FFFFFF !important; letter-spacing: -0.01em !important; }',
    '.zavi-hg-pill { font-family: ui-monospace, SFMono-Regular, Menlo, monospace !important; font-size: 9.5px !important; letter-spacing: 0.14em !important; text-transform: uppercase !important; color: rgba(255,255,255,0.85) !important; border: 1px solid rgba(255,255,255,0.22) !important; background: rgba(255,255,255,0.09) !important; padding: 4px 10px !important; border-radius: 999px !important; }',
    '#zavi-human-title { margin: 0 0 8px !important; font-size: 24px !important; font-weight: 700 !important; color: #FFFFFF !important; letter-spacing: -0.015em !important; line-height: 1.2 !important; }',
    '#zavi-human-desc { margin: 0 0 22px !important; font-size: 13.5px !important; color: rgba(255,255,255,0.74) !important; line-height: 1.55 !important; }',
    '#zavi-human-btn { width: 100% !important; padding: 14px 16px !important; border-radius: 14px !important; border: 1px solid rgba(255,255,255,0.26) !important; background: rgba(255,255,255,0.11) !important; color: #FFFFFF !important; display: flex !important; align-items: center !important; gap: 13px !important; font-size: 14px !important; font-weight: 600 !important; cursor: pointer !important; }',
    '#zavi-human-btn:hover { background: rgba(255,255,255,0.19) !important; border-color: rgba(255,255,255,0.45) !important; }',
    '#zavi-human-box { width: 22px !important; height: 22px !important; border-radius: 6px !important; border: 1.5px solid rgba(255,255,255,0.65) !important; background: rgba(255,255,255,0.08) !important; display: flex !important; align-items: center !important; justify-content: center !important; flex-shrink: 0 !important; color: #0D0F14 !important; font-size: 13px !important; font-weight: 800 !important; }',
    '#zavi-human-box.done { background: #FFFFFF !important; border-color: #FFFFFF !important; }',
    '#zavi-human-status { margin-top: 12px !important; font-size: 12px !important; color: rgba(255,255,255,0.82) !important; min-height: 18px !important; text-align: center !important; }',
    '#zavi-human-footer { margin-top: 18px !important; padding-top: 14px !important; border-top: 1px solid rgba(255,255,255,0.14) !important; font-family: ui-monospace, SFMono-Regular, Menlo, monospace !important; font-size: 9.5px !important; letter-spacing: 0.08em !important; text-transform: uppercase !important; color: rgba(255,255,255,0.52) !important; text-align: center !important; }'
  ].join('\n');
  (document.head || document.documentElement).appendChild(style);
  document.documentElement.classList.add('zavi-human-locked');

  function mountGate() {
    if (!document.body || document.getElementById('zavi-human-gate') || isVerified()) return;
    var overlay = document.createElement('div');
    overlay.id = 'zavi-human-gate';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Verify You Are Human');
    overlay.innerHTML =
      '<div id="zavi-human-card">' +
        '<div class="zavi-hg-top">' +
          '<span class="zavi-hg-brand">ZReview</span>' +
          '<span class="zavi-hg-pill">Human Verification</span>' +
        '</div>' +
        '<div id="zavi-human-title">Verify You Are Human</div>' +
        '<p id="zavi-human-desc">Tap once below to continue to ZReview.</p>' +
        '<button type="button" id="zavi-human-btn">' +
          '<span id="zavi-human-box" aria-hidden="true"></span>' +
          '<span id="zavi-human-label">I am human &mdash; Continue</span>' +
        '</button>' +
        '<div id="zavi-human-status" role="alert"></div>' +
        '<div id="zavi-human-footer">Copyright (c) 2026 Zaveriya. All Rights Reserved.</div>' +
      '</div>';
    document.body.appendChild(overlay);

    var btn = document.getElementById('zavi-human-btn');
    var box = document.getElementById('zavi-human-box');
    var label = document.getElementById('zavi-human-label');
    var statusEl = document.getElementById('zavi-human-status');

    btn.addEventListener('click', function (ev) {
      if (!ev.isTrusted || navigator.webdriver) {
        statusEl.textContent = 'Please tap manually to continue.';
        return;
      }
      btn.disabled = true;
      box.classList.add('done');
      box.textContent = '\u2713';
      label.textContent = 'Opening ZReview...';
      try {
        sessionStorage.setItem(SESSION_KEY, String(Date.now() + 1800 * 1000));
        document.cookie = FLAG_COOKIE + '; Path=/; SameSite=Lax; Max-Age=1800';
      } catch (e) {}
      setTimeout(function () {
        document.documentElement.classList.remove('zavi-human-locked');
        overlay.remove();
      }, 180);
    });
  }

  if (document.body) mountGate();
  else document.addEventListener('DOMContentLoaded', mountGate);
})();
