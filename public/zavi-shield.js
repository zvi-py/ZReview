/*!
 * ZReview — Theme-Matched ScreenShield & Proprietary Provenance Guard
 * Built & Engineered by Zaveriya
 * Copyright (c) 2026 Zaveriya. All Rights Reserved.
 */
(function () {
  'use strict';

  var COPYRIGHT_TEXT = 'Copyright (c) 2026 Zaveriya. All Rights Reserved.';

  try {
    if (!Object.prototype.hasOwnProperty.call(window, '__ZAVERIYA_COPYRIGHT__')) {
      Object.defineProperty(window, '__ZAVERIYA_COPYRIGHT__', {
        value: Object.freeze({
          product: 'ZReview',
          owner: 'Zaveriya',
          year: 2026,
          notice: COPYRIGHT_TEXT,
        }),
        writable: false,
        configurable: false,
        enumerable: true,
      });
    }
  } catch (e) {}

  try {
    console.info(
      '%c ZReview %c Built by Zaveriya · ' + COPYRIGHT_TEXT + ' ',
      'background:#2E5629;color:#FAF7EE;font-weight:700;padding:2px 8px;border-radius:3px 0 0 3px;',
      'background:#F4F4F6;color:#111111;border:1px solid #2E5629;padding:2px 8px;border-radius:0 3px 3px 0;'
    );
  } catch (e) {}

  function isEditable(target) {
    if (!target || !target.tagName) return false;
    var tag = String(target.tagName).toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || Boolean(target.isContentEditable);
  }

  function injectStyles() {
    if (document.getElementById('zavi-shield-styles')) return;
    var style = document.createElement('style');
    style.id = 'zavi-shield-styles';
    style.textContent = [
      'html, body, body * { -webkit-touch-callout: none; }',
      'body { -webkit-user-select: none; -moz-user-select: none; user-select: none; }',
      'input, textarea, select, [contenteditable="true"] { -webkit-user-select: text !important; -moz-user-select: text !important; user-select: text !important; }',
      'img, video, svg { -webkit-user-drag: none; user-drag: none; }',
      '@media print { html, body, #root, #__next { display: none !important; visibility: hidden !important; opacity: 0 !important; } }',
      '#zavi-screen-curtain { position: fixed !important; inset: 0 !important; z-index: 2147483647 !important; background: rgba(250, 247, 238, 0.72) !important; backdrop-filter: blur(24px) saturate(140%) !important; -webkit-backdrop-filter: blur(24px) saturate(140%) !important; display: none; align-items: center !important; justify-content: center !important; padding: 24px !important; text-align: center !important; cursor: pointer !important; }',
      '#zavi-screen-curtain.is-active { display: flex !important; }',
      '#zavi-screen-curtain-card { max-width: 400px !important; width: 100% !important; border-radius: 18px !important; border: 1px solid #E8E3D5 !important; background: rgba(255, 255, 255, 0.92) !important; backdrop-filter: blur(28px) saturate(145%) !important; -webkit-backdrop-filter: blur(28px) saturate(145%) !important; padding: 28px 24px 24px !important; box-shadow: 0 24px 60px rgba(24, 40, 23, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9) !important; font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif !important; }',
      '#zavi-screen-curtain-badge { display: inline-flex !important; font-family: "Space Grotesk", ui-monospace, SFMono-Regular, monospace !important; font-size: 9.5px !important; letter-spacing: 0.14em !important; text-transform: uppercase !important; color: #2E5629 !important; border: 1px solid rgba(46, 86, 41, 0.24) !important; background: rgba(46, 86, 41, 0.08) !important; padding: 4px 11px !important; border-radius: 999px !important; margin-bottom: 16px !important; }',
      '#zavi-screen-curtain-title { margin: 0 0 8px !important; font-family: "Fraunces", Georgia, serif !important; font-size: 23px !important; font-weight: 600 !important; color: #182817 !important; letter-spacing: -0.015em !important; }',
      '#zavi-screen-curtain-msg { margin: 0 0 16px !important; font-size: 13.5px !important; line-height: 1.55 !important; color: rgba(24, 40, 23, 0.66) !important; }',
      '#zavi-screen-curtain-copy { margin: 0 0 18px !important; padding-top: 12px !important; border-top: 1px solid #E8E3D5 !important; font-family: "Space Grotesk", ui-monospace, SFMono-Regular, monospace !important; font-size: 9.5px !important; letter-spacing: 0.08em !important; text-transform: uppercase !important; color: rgba(24, 40, 23, 0.46) !important; }',
      '#zavi-screen-curtain-btn { appearance: none !important; border: none !important; background: #2E5629 !important; color: #FAF7EE !important; font-family: "Space Grotesk", ui-monospace, SFMono-Regular, monospace !important; font-size: 10.5px !important; font-weight: 700 !important; letter-spacing: 0.12em !important; text-transform: uppercase !important; padding: 11px 22px !important; border-radius: 999px !important; cursor: pointer !important; }'
    ].join('\n');
    (document.head || document.documentElement).appendChild(style);
  }

  var curtainReason = '';
  var clearTimer = null;

  function ensureCurtain() {
    if (!document.body) return null;
    var el = document.getElementById('zavi-screen-curtain');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'zavi-screen-curtain';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.innerHTML =
      '<div id="zavi-screen-curtain-card">' +
        '<div id="zavi-screen-curtain-badge">PROTECTED VIEW</div>' +
        '<div id="zavi-screen-curtain-title">Protected Session</div>' +
        '<p id="zavi-screen-curtain-msg"></p>' +
        '<p id="zavi-screen-curtain-copy">' + COPYRIGHT_TEXT + '</p>' +
        '<button type="button" id="zavi-screen-curtain-btn">Resume Session</button>' +
      '</div>';
    el.addEventListener('click', function () { hideCurtain(true); });
    document.body.appendChild(el);
    return el;
  }

  function showCurtain(reason, autoHideMs) {
    curtainReason = reason;
    var el = ensureCurtain();
    if (!el) return;
    var msg = document.getElementById('zavi-screen-curtain-msg');
    if (msg) msg.textContent = reason;
    el.classList.add('is-active');
    if (clearTimer) { clearTimeout(clearTimer); clearTimer = null; }
    if (autoHideMs && autoHideMs > 0) {
      clearTimer = setTimeout(function () { hideCurtain(true); }, autoHideMs);
    }
  }

  function hideCurtain(force) {
    if (!force && curtainReason && curtainReason.indexOf('capture') !== -1) return;
    curtainReason = '';
    if (clearTimer) { clearTimeout(clearTimer); clearTimer = null; }
    var el = document.getElementById('zavi-screen-curtain');
    if (el) el.classList.remove('is-active');
  }

  injectStyles();
  if (document.body) ensureCurtain();
  else document.addEventListener('DOMContentLoaded', ensureCurtain);

  document.addEventListener('contextmenu', function (e) { if (!isEditable(e.target)) e.preventDefault(); });
  document.addEventListener('copy', function (e) { if (!isEditable(e.target)) e.preventDefault(); });
  document.addEventListener('cut', function (e) { if (!isEditable(e.target)) e.preventDefault(); });
  document.addEventListener('selectstart', function (e) { if (!isEditable(e.target)) e.preventDefault(); });
  document.addEventListener('dragstart', function (e) {
    var tag = String((e.target && e.target.tagName) || '').toLowerCase();
    if (tag === 'img' || tag === 'video' || tag === 'svg' || !isEditable(e.target)) e.preventDefault();
  });

  window.addEventListener('keydown', function (e) {
    var k = String(e.key || '').toLowerCase();
    var mod = e.ctrlKey || e.metaKey;
    if (e.key === 'PrintScreen' || e.code === 'PrintScreen') {
      e.preventDefault();
      showCurtain('Screen capture and unauthorized copying are disabled on this work.', 2200);
      return;
    }
    if (mod && e.shiftKey && ['s', '3', '4', '5', '6', 'i', 'c', 'j'].indexOf(k) !== -1) {
      e.preventDefault();
      showCurtain('Screen capture and inspection shortcuts are restricted.', 2200);
      return;
    }
    if (e.key === 'F12') {
      e.preventDefault();
      showCurtain('Inspection shortcuts are restricted on this work.', 2000);
      return;
    }
    if (mod && (k === 'p' || k === 's' || k === 'u')) {
      e.preventDefault();
      showCurtain('Saving, printing, and source view captures are disabled.', 2000);
      return;
    }
    if (mod && !isEditable(e.target) && ['c', 'x', 'a'].indexOf(k) !== -1) {
      e.preventDefault();
    }
  }, true);

  window.addEventListener('keyup', function (e) {
    if (e.key === 'PrintScreen' || e.code === 'PrintScreen') {
      showCurtain('Screen capture and unauthorized copying are disabled on this work.', 2200);
    }
  }, true);

  window.addEventListener('beforeprint', function () {
    showCurtain('Printing and PDF capture are disabled on this work.', 2500);
  });

  window.addEventListener('blur', function () {
    showCurtain('Protected view paused while window is unfocused.');
  });

  window.addEventListener('focus', function () {
    if (curtainReason.indexOf('unfocused') !== -1 || curtainReason.indexOf('switching') !== -1) hideCurtain(true);
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) showCurtain('Protected view hidden while switching screens.');
    else if (document.hasFocus() && (curtainReason.indexOf('unfocused') !== -1 || curtainReason.indexOf('switching') !== -1)) hideCurtain(true);
  });
})();
