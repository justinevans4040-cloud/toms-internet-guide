function updateBanner() {
  if (!ui.updateReady) return '';
  return `<section class="update-banner" role="status" aria-live="polite">
    <div>${icon('rotate',24)}<span><strong>Tom’s Internet Guide was updated.</strong><small>Restart once to load version ${APP_VERSION}.</small></span></div>
    <button class="primary-button" data-action="apply-update">Restart Now</button>
  </section>`;
}
function isTyping() {
  const active = document.activeElement;
  return !!active && (active.matches('input, textarea, [contenteditable="true"]'));
}
function applyAvailableUpdate() {
  if (serviceWorkerRegistration?.waiting) {
    serviceWorkerRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
  } else if (ui.updateReady) {
    location.reload();
  }
}
function scheduleAutomaticUpdate() {
  clearTimeout(automaticUpdateTimer);
  automaticUpdateTimer = setTimeout(() => {
    if (!isTyping() && serviceWorkerRegistration?.waiting) applyAvailableUpdate();
  }, 2500);
}
function markUpdateReady() {
  ui.updateReady = true;
  ui.updateStatus = `Version ${APP_VERSION} is ready. Restarting automatically.`;
  render();
  scheduleAutomaticUpdate();
}
async function checkForUpdates() {
  if (!serviceWorkerRegistration) {
    ui.updateStatus = 'Offline update service is not available in this browser.';
    render();
    return;
  }
  ui.updateStatus = 'Checking for updates…';
  render();
  try {
    await serviceWorkerRegistration.update();
    if (serviceWorkerRegistration.waiting) markUpdateReady();
    else {
      ui.updateStatus = `Tom’s Internet Guide ${APP_VERSION} is current.`;
      render();
    }
  } catch {
    ui.updateStatus = 'Update check could not reach the website. The app will try again when online.';
    render();
  }
}
async function registerUpdateService() {
  if (!('serviceWorker' in navigator)) return;
  try {
    const registration = await navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' });
    serviceWorkerRegistration = registration;
    const inspectRegistration = () => {
      if (registration.waiting && navigator.serviceWorker.controller) markUpdateReady();
    };
    inspectRegistration();
    registration.addEventListener('updatefound', () => {
      const worker = registration.installing;
      worker?.addEventListener('statechange', () => {
        if (worker.state === 'installed' && navigator.serviceWorker.controller) markUpdateReady();
      });
    });
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloadingForUpdate) return;
      reloadingForUpdate = true;
      location.reload();
    });
    window.setInterval(() => registration.update().catch(() => {}), 60 * 60 * 1000);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') registration.update().catch(() => {});
    });
  } catch (error) {
    console.warn('Offline updates are unavailable:', error);
  }
}

function installBanner() {
  if (isStandalone() || state.installBannerDismissed || installCompleted) return '';
  const ready = isSecureInstallContext();
  return `<section class="install-banner" aria-label="Install Tom's Internet Guide">
    <div class="install-banner-icon">${icon('download',26)}</div>
    <div><strong>Put Tom’s Guide on ${installPlatformLabel()}</strong><p>${ready?'Install it for one-tap access and offline lessons.':'Phone installation becomes available from the secure HTTPS link.'}</p></div>
    <div class="install-banner-actions"><button class="secondary-button" data-action="open-install-guide">How to Install</button><button class="icon-button install-dismiss" data-action="dismiss-install-banner" aria-label="Dismiss installation message">${icon('close',18)}</button></div>
  </section>`;
}

function installModal() {
  const standalone = isStandalone() || installCompleted;
  const secure = isSecureInstallContext();
  let title = 'Install Tom’s Internet Guide';
  let body = '';
  let primary = '';

  if (standalone) {
    body = `<div class="install-success">${icon('check',42)}<div><strong>The app is installed.</strong><p>Open it from the Home Screen, app list, Start Menu, or desktop shortcut.</p></div></div>`;
  } else if (!secure) {
    body = `<div class="install-warning">${icon('warning',34)}<div><strong>A secure link is required.</strong><p>Phone installation and offline mode work after this package is placed on an HTTPS website. A downloaded HTML file cannot register the offline service worker.</p></div></div>`;
  } else if (deferredInstallPrompt) {
    body = `<ol class="install-steps"><li><span>1</span><p>Tap <strong>Install Now</strong>.</p></li><li><span>2</span><p>Confirm the installation when your browser asks.</p></li><li><span>3</span><p>Open Tom’s Guide from the new app icon.</p></li></ol>`;
    primary = `<button class="primary-button install-primary" data-action="install-app">Install Now</button>`;
  } else if (isIos()) {
    body = `<ol class="install-steps"><li><span>1</span><p>Open this page in <strong>Safari</strong>.</p></li><li><span>2</span><p>Tap the <strong>Share</strong> button—the square with an upward arrow.</p></li><li><span>3</span><p>Scroll and choose <strong>Add to Home Screen</strong>.</p></li><li><span>4</span><p>Tap <strong>Add</strong>. Tom’s Guide will appear like an app.</p></li></ol>`;
  } else if (isFireTablet()) {
    body = `<ol class="install-steps"><li><span>1</span><p>Open this page in the <strong>Silk browser</strong>.</p></li><li><span>2</span><p>Open the browser menu.</p></li><li><span>3</span><p>Choose <strong>Add to Home</strong>, <strong>Add to Home Screen</strong>, or <strong>Install</strong>.</p></li><li><span>4</span><p>Confirm the name and icon.</p></li></ol>`;
  } else if (isAndroid()) {
    body = `<ol class="install-steps"><li><span>1</span><p>Open this page in <strong>Chrome</strong>.</p></li><li><span>2</span><p>Tap the three-dot browser menu.</p></li><li><span>3</span><p>Choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.</p></li><li><span>4</span><p>Tap <strong>Install</strong> to add the app icon.</p></li></ol>`;
  } else {
    body = `<ol class="install-steps"><li><span>1</span><p>Open the browser menu.</p></li><li><span>2</span><p>Choose <strong>Install app</strong> or <strong>Add to Home Screen</strong>.</p></li><li><span>3</span><p>Confirm the installation.</p></li></ol>`;
  }

  return `<div class="install-overlay" role="dialog" aria-modal="true" aria-labelledby="install-title">
    <div class="install-sheet">
      <div class="install-sheet-header"><div>${icon('download',28)}<div><h2 id="install-title">${title}</h2><p>${installPlatformLabel()}</p></div></div><button data-action="close-install-guide" aria-label="Close installation guide">${icon('close',24)}</button></div>
      <div class="install-sheet-body">${body}${primary}<p class="install-note">Progress stays on this device. No Tom’s Guide account is required.</p></div>
    </div>
  </div>`;
}

function shell(content) {
  const nav = navItems.map(([id,label]) => `<button data-action="navigate" data-view="${id}" class="${ui.view===id?'active':''}">${icon(id,23)}<span>${label}</span></button>`).join('');
  return `
    <div class="app-shell">
      <button class="nav-scrim ${ui.mobileNav?'show':''}" data-action="close-nav" aria-label="Close menu"></button>
      <aside class="sidebar ${ui.mobileNav?'open':''}">
        <div class="brand-block"><div><p class="brand-title">Tom’s</p><p class="brand-title">Internet Guide</p></div><button class="mobile-close" data-action="close-nav" aria-label="Close menu">${icon('close',24)}</button></div>
        <img class="tom-avatar" src="${avatar}" alt="Friendly illustration of Tom in a country hat" />
        <p class="welcome-small">Welcome back,<br><strong>Tom!</strong></p>
        <nav aria-label="Main navigation">${nav}</nav>
        <button class="need-help" data-action="navigate" data-view="help">${icon('help',22)} Need Help?</button>
      </aside>
      <main class="main-content">
        <header class="topbar">
          <button class="menu-button" data-action="open-nav" aria-label="Open menu">${icon('menu',26)}</button>
          <div class="topbar-spacer"></div>
          <div class="top-stats"><span>${icon('fire',22)} ${state.streak} day streak</span><span>${icon('trophy',22)} ${state.points} points</span></div>
          <button class="top-help" data-action="open-helper">${icon('chat',22)} <span>Ask the Guide</span></button>
        </header>
        ${updateBanner()}
        ${content}
      </main>
      <button class="floating-help" data-action="open-helper" aria-label="Open course helper">${icon('chat',28)}<span>Ask the Guide</span></button>
      ${ui.helperOpen ? helperPanel() : ''}
      ${ui.installOpen ? installModal() : ''}
    </div>`;
}
