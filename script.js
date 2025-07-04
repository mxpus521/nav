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
    const linksContainer = document.getElementById('links-section');

    // --- RENDER FUNCTION ---
    const renderLinks = () => {
        linksContainer.innerHTML = '';
        for (const category in linksData) {
            const categoryGroup = document.createElement('div');
            categoryGroup.className = 'category-group';

            const title = document.createElement('h2');
            title.className = 'category-title';
            title.textContent = category;
            categoryGroup.appendChild(title);

            const linkList = document.createElement('ul');
            linkList.className = 'link-list';

            linksData[category].forEach(link => {
                const item = document.createElement('li');
                item.className = 'link-item';

                const anchor = document.createElement('a');
                anchor.className = 'link-anchor';
                anchor.href = link.url;
                anchor.target = '_blank';

                const favicon = document.createElement('img');
                favicon.className = 'link-favicon';
                favicon.src = `https://www.google.com/s2/favicons?sz=32&domain_url=${link.url}`;
                favicon.alt = '';

                const name = document.createElement('span');
                name.className = 'link-name';
                name.textContent = link.name;

                anchor.appendChild(favicon);
                anchor.appendChild(name);
                item.appendChild(anchor);
                linkList.appendChild(item);
            });

            categoryGroup.appendChild(linkList);
            linksContainer.appendChild(categoryGroup);
        }
    };

    // --- INITIALIZATION ---
    renderLinks();
});
