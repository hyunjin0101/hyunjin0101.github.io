(() => {
    const root = document.documentElement;
    const button = document.getElementById('theme');
    const key = 'tech-theme-v2';
    let mode = 'dark';
    try { if (localStorage.getItem(key) === 'light') mode = 'light'; } catch (_) {}
    function setTheme(value) {
        root.dataset.theme = value;
        if (!button) return;
        const next = value === 'dark' ? '화이트 모드' : '다크 모드';
        button.textContent = value === 'dark' ? '☀ ' + next : '☾ ' + next;
        button.setAttribute('aria-label', next + '로 변경');
    }
    setTheme(mode);
    if (button) button.addEventListener('click', () => {
        const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        setTheme(next);
        try { localStorage.setItem(key, next); } catch (_) {}
    });
})();
