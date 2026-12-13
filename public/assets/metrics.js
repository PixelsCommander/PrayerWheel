// Expose measurements locally. A configured first-party collector receives only
// the canonical path, coarse acquisition channel, and numeric Web Vitals.
(() => {
    const canonical = document.querySelector('link[rel=canonical]');
    if (!canonical || window.top !== window) return;
    const path = new URL(canonical.href).pathname;
    const host = document.referrer && new URL(document.referrer).hostname;
    const source = !host ? 'direct' : host === location.hostname ? 'internal' :
        /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.yahoo\.com|yandex\.(ru|com))$/.test(host)
            ? 'search' : 'referral';
    const endpoint = document.querySelector('meta[name=metrics-endpoint]');
    function report({name, value}) {
        const detail = {path, source, name, value};
        window.dispatchEvent(new CustomEvent('wheel-metric', {detail}));
        if (endpoint && navigator.sendBeacon && navigator.doNotTrack !== '1') {
            navigator.sendBeacon(endpoint.content, JSON.stringify(detail));
        }
    }
    report({name: 'view', value: 1});
    import('/assets/web-vitals.js').then(({onLCP, onINP, onCLS}) => {
        onLCP(report);
        onINP(report);
        onCLS(report);
    }).catch(() => {});
})();
