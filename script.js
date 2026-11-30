document.addEventListener('DOMContentLoaded', () => {

    // --- DATA ---
    const linksData = {
        '搜索引擎': [
            { name: 'Google', url: 'https://google.com' },
            { name: 'Bing', url: 'https://bing.com' },
            { name: 'Baidu', url: 'https://www.baidu.com' },
            { name: 'DuckDuckGo', url: 'https://duckduckgo.com' },
            { name: 'Yandex', url: 'https://yandex.com' },
        ],
        '社交媒体': [
            { name: 'Facebook', url: 'https://facebook.com' },
            { name: 'Twitter', url: 'https://twitter.com' },
            { name: 'Instagram', url: 'https://instagram.com' },
            { name: 'LinkedIn', url: 'https://linkedin.com' },
            { name: 'Reddit', url: 'https://reddit.com' },
            { name: 'TikTok', url: 'https://www.tiktok.com' },
            { name: 'Pinterest', url: 'https://pinterest.com' },
        ],
        '视频 & 设计': [
            { name: 'YouTube', url: 'https://youtube.com' },
            { name: 'Vimeo', url: 'https://vimeo.com' },
            { name: 'Twitch', url: 'https://twitch.tv' },
            { name: 'Bilibili', url: 'https://bilibili.com' },
            { name: 'Figma', url: 'https://figma.com' },
            { name: 'Canva', url: 'https://canva.com' },
            { name: 'Adobe', url: 'https://www.adobe.com/' },
        ],
        '开发者工具': [
            { name: 'GitHub', url: 'https://github.com' },
            { name: 'GitLab', url: 'https://gitlab.com' },
            { name: 'Stack Overflow', url: 'https://stackoverflow.com' },
            { name: 'Vercel', url: 'https://vercel.com' },
            { name: 'Netlify', url: 'https://www.netlify.com' },
            { name: 'Docker Hub', url: 'https://hub.docker.com/' },
            { name: 'JetBrains', url: 'https://www.jetbrains.com' },
        ],
        'AI 工具': [
            { name: 'ChatGPT', url: 'https://chat.openai.com/' },
            { name: 'Midjourney', url: 'https://www.midjourney.com/' },
            { name: 'Perplexity AI', url: 'https://www.perplexity.ai/' },
            { name: 'Poe', url: 'https://poe.com/' },
            { name: 'Hugging Face', url: 'https://huggingface.co/' },
        ],
        '购物': [
            { name: 'Amazon', url: 'https://www.amazon.com' },
            { name: 'eBay', url: 'https://www.ebay.com' },
            { name: 'Alibaba', url: 'https://www.alibaba.com' },
            { name: 'Walmart', url: 'https://www.walmart.com' },
            { name: 'IKEA', url: 'https://www.ikea.com' },
        ],
        '新闻资讯': [
            { name: 'Wikipedia', url: 'https://www.wikipedia.org/' },
            { name: 'BBC News', url: 'https://www.bbc.com/news' },
            { name: 'The New York Times', url: 'https://www.nytimes.com/' },
            { name: 'Reuters', url: 'https://www.reuters.com/' },
            { name: 'Associated Press', url: 'https://apnews.com/' },
        ],
        '生产力': [
            { name: 'Notion', url: 'https://www.notion.so/' },
            { name: 'Trello', url: 'https://trello.com/' },
            { name: 'Slack', url: 'https://slack.com/' },
            { name: 'Google Drive', url: 'https://www.google.com/drive/' },
            { name: 'Dropbox', url: 'https://www.dropbox.com/' },
        ],
    };

    // --- ELEMENTS ---
    const root = document.documentElement;
    const nav = document.getElementById('category-nav');
    const linksContainer = document.getElementById('links-section');
    const themeToggle = document.getElementById('theme-toggle');
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const yearEl = document.getElementById('year');

    const ARROW_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"></path><path d="M8 7h9v9"></path></svg>';

    const getHost = (url) => {
        try {
            return new URL(url).hostname.replace(/^www\./, '');
        } catch (error) {
            return '';
        }
    };

    const createCard = (link) => {
        const host = getHost(link.url);

        const item = document.createElement('li');
        item.className = 'link-item';

        const anchor = document.createElement('a');
        anchor.className = 'link-card';
        anchor.href = link.url;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';

        const icon = document.createElement('span');
        icon.className = 'card-icon';
        icon.setAttribute('aria-hidden', 'true');

        const fallback = document.createElement('span');
        fallback.className = 'card-fallback';
        fallback.textContent = link.name.trim().charAt(0).toUpperCase();

        const favicon = document.createElement('img');
        favicon.className = 'card-favicon';
        favicon.src = `https://www.google.com/s2/favicons?sz=64&domain=${encodeURIComponent(host)}`;
        favicon.alt = '';
        favicon.width = 20;
        favicon.height = 20;
        favicon.loading = 'lazy';
        favicon.decoding = 'async';
        favicon.referrerPolicy = 'no-referrer';
        favicon.addEventListener('error', () => favicon.classList.add('is-hidden'), { once: true });

        icon.append(fallback, favicon);

        const body = document.createElement('span');
        body.className = 'card-body';

        const name = document.createElement('span');
        name.className = 'card-name';
        name.textContent = link.name;

        const domain = document.createElement('span');
        domain.className = 'card-domain';
        domain.textContent = host;

        body.append(name, domain);

        const arrow = document.createElement('span');
        arrow.className = 'card-arrow';
        arrow.innerHTML = ARROW_SVG;

        anchor.append(icon, body, arrow);
        item.append(anchor);
        return item;
    };

    // --- RENDER ---
    linksContainer.innerHTML = '';

    Object.entries(linksData).forEach(([category, links], index) => {
        const sectionId = `category-${index + 1}`;
        const titleId = `category-title-${index + 1}`;

        const group = document.createElement('section');
        group.className = 'category';
        group.id = sectionId;
        group.style.setProperty('--i', index);
        group.setAttribute('aria-labelledby', titleId);

        const head = document.createElement('div');
        head.className = 'section-head';

        const title = document.createElement('h2');
        title.className = 'section-title';
        title.id = titleId;
        title.textContent = category;

        head.append(title);

        const list = document.createElement('ul');
        list.className = 'link-list';
        links.forEach((link) => list.append(createCard(link)));

        group.append(head, list);
        linksContainer.append(group);

        const item = document.createElement('a');
        item.className = 'nav-item';
        item.href = `#${sectionId}`;
        item.dataset.target = sectionId;
        item.textContent = category;
        nav.append(item);
    });

    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    // --- SCROLL SPY ---
    const navItems = Array.from(nav.querySelectorAll('.nav-item'));
    const sections = Array.from(linksContainer.querySelectorAll('.category'));
    let activeSection = null;

    const revealNavItem = (item) => {
        const navBox = nav.getBoundingClientRect();
        const itemBox = item.getBoundingClientRect();

        if (itemBox.left < navBox.left || itemBox.right > navBox.right) {
            nav.scrollBy({
                left: itemBox.left - navBox.left - 12,
                behavior: 'smooth',
            });
        }
    };

    const setActiveSection = (sectionId) => {
        if (sectionId === activeSection) return;
        activeSection = sectionId;

        navItems.forEach((item) => {
            const isActive = item.dataset.target === sectionId;
            item.classList.toggle('is-active', isActive);

            if (isActive) {
                item.setAttribute('aria-current', 'true');
                revealNavItem(item);
            } else {
                item.removeAttribute('aria-current');
            }
        });
    };

    let spyFrame = null;
    const updateSpy = () => {
        spyFrame = null;

        const compact = window.matchMedia('(max-width: 1080px)').matches;
        const marker = compact ? 150 : 96;
        let current = null;

        sections.forEach((section) => {
            if (section.getBoundingClientRect().top <= marker) {
                current = section;
            }
        });

        setActiveSection(current ? current.id : null);
    };

    window.addEventListener('scroll', () => {
        if (!spyFrame) spyFrame = requestAnimationFrame(updateSpy);
    }, { passive: true });

    window.addEventListener('resize', () => {
        if (!spyFrame) spyFrame = requestAnimationFrame(updateSpy);
    });

    updateSpy();

    // --- THEME ---
    const THEME_KEY = 'nav-theme';
    const THEME_COLORS = { dark: '#0a0b09', light: '#f4f4ee' };

    const applyTheme = (theme) => {
        root.dataset.theme = theme;

        const isDark = theme === 'dark';
        themeToggle.setAttribute('aria-label', isDark ? '切换到浅色模式' : '切换到深色模式');
        themeToggle.title = isDark ? '切换到浅色模式' : '切换到深色模式';

        if (themeMeta) {
            themeMeta.setAttribute('content', THEME_COLORS[theme]);
        }
    };

    let savedTheme = null;
    try {
        savedTheme = localStorage.getItem(THEME_KEY);
    } catch (error) { /* storage may be unavailable */ }

    const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    const initialTheme = savedTheme === 'light' || savedTheme === 'dark'
        ? savedTheme
        : (prefersLight ? 'light' : 'dark');

    applyTheme(initialTheme);

    themeToggle.addEventListener('click', () => {
        const next = root.dataset.theme === 'light' ? 'dark' : 'light';
        applyTheme(next);

        try {
            localStorage.setItem(THEME_KEY, next);
        } catch (error) { /* ignore */ }
    });
});
