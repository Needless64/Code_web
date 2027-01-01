// Auto-open the Explore mode on the Home page once the 3D stage is available.
// It clicks the site's own "Explore the Carnival" button one time. If the user
// later presses Esc ("Back to the show"), it does not reopen.
(function () {
  var done = false;
  var tries = 0;
  var hintShown = false;

  function isHome() {
    var p = location.pathname;
    return p === '/' || p === '/index.html';
  }

  function hasWebGL() {
    try {
      var c = document.createElement('canvas');
      var gl = c.getContext('webgl2') || c.getContext('webgl');
      if (!gl) return false;
      var lose = gl.getExtension('WEBGL_lose_context');
      if (lose) lose.loseContext();
      return true;
    } catch (e) {
      return false;
    }
  }

  function showHint() {
    if (hintShown || done) return;
    hintShown = true;
    var ok = hasWebGL();
    var d = document.createElement('div');
    d.id = 'webgl-help';
    d.style.cssText = 'position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:99999;max-width:min(92vw,580px);background:#1b1420;color:#f4ead8;border:1px solid #c9a227;border-radius:10px;padding:12px 16px;font:14px/1.5 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.6)';
    d.innerHTML = ok
      ? 'The 3D stage did not start in this browser. Reload this page. If it still fails, turn on <b>hardware acceleration</b> in the browser settings (for Chrome: <b>chrome://settings/system</b>) and relaunch the browser.'
      : 'Explore mode needs WebGL, and this browser has WebGL turned off. Open <b>chrome://settings/system</b> and turn on <b>Use graphics acceleration when available</b>, then relaunch the browser. On Chrome, you can also open <b>chrome://flags</b>, enable <b>Override software rendering list</b>, and relaunch.';
    document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 40000);
  }

  function openExplore() {
    if (done || !isHome()) return;
    if (document.documentElement.dataset.explore === '1') { done = true; return; }
    var btn = document.querySelector('.explore-btn');
    if (btn) {
      done = true;
      try { btn.dispatchEvent(new FocusEvent('focus')); } catch (e) {}
      btn.click();
      return;
    }
    if (tries === 24 && !hasWebGL()) showHint(); // about 6 s with no WebGL
    if (++tries < 160) {
      setTimeout(openExplore, 250); // try for about 40 s
    } else {
      showHint();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', openExplore);
  } else {
    openExplore();
  }
})();
