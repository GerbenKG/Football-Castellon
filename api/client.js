(() => {
  "use strict";

  let csrfTokenPromise = null;
  const previewParameters = new URLSearchParams(window.location?.search || '');
  const previewKey = previewParameters.has('view_as') ? previewParameters.get('view_as') : null;
  const memberPreview = previewKey !== null;
  window.footballPreviewKey = previewKey;
  window.footballPreviewActive = memberPreview;

  async function request(path, options = {}) {
    const method = String(options.method || "GET").toUpperCase();
    const headers = {
      Accept: "application/json",
      ...(options.headers || {}),
    };
    if (memberPreview) headers['X-FC-Preview'] = previewKey;

    if (!["GET", "HEAD", "OPTIONS"].includes(method)) {
      if (memberPreview || (window.isFootballPreview?.() && path !== "/api/auth/logout.php")) {
        throw new Error("Preview mode is read-only");
      }
      if (!csrfTokenPromise) {
        csrfTokenPromise = fetch("/api/auth/csrf.php", {
          credentials: "same-origin",
          headers: { Accept: "application/json" },
        })
          .then(async response => {
            const data = await response.json().catch(() => null);
            if (!response.ok) throw new Error(data?.error || `CSRF request failed (${response.status})`);
            return data.csrf_token;
          })
          .catch(error => {
            csrfTokenPromise = null;
            throw error;
          });
      }
      headers["X-CSRF-Token"] = await csrfTokenPromise;
    }

    const response = await fetch(path, {
      credentials: "same-origin",
      ...options,
      // Club snapshots contain live settings (including the active theme).
      // Never let the browser reuse an old authenticated GET response.
      ...(method === "GET" ? { cache: "no-store" } : {}),
      headers,
    });

    let data = null;
    try {
      data = await response.json();
    } catch (_) {
      data = null;
    }
    if (data?.preview && memberPreview) {
      window.footballPreviewInfo = data.preview;
      window.dispatchEvent(new CustomEvent('football:member-preview', {detail:data.preview}));
    }

    if (!response.ok) {
      const message = data?.error || `Request failed (${response.status})`;
      const error = new Error(message);
      error.status = response.status;
      if (response.status === 401 || response.status === 403) csrfTokenPromise = null;
      throw error;
    }

    return data;
  }

  window.api = {
    request,
    get: path => request(path),
    post: (path, body) => request(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  };
})();
