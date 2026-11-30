document.addEventListener('DOMContentLoaded', () => {

    // --- DATA ---
    const linksData = {
        "Ai搜索": [
            { name: "智谱清言", url: "https://chatglm.cn/" },
            { name: "mimo小米AI", url: "https://mimo.xiaomi.com/" },
            { name: "openrouter", url: "https://openrouter.ai/" },
            { name: "千问国内版", url: "https://www.qianwen.com/" },
            { name: "chatgpt", url: "https://chatgpt.com/" },
            { name: "豆包", url: "https://www.doubao.com/chat/" },
            { name: "扣子空间", url: "https://space.coze.cn/" },
            { name: "通义千问", url: "https://chat.qwen.ai/" },
            { name: "kimi", url: "https://kimi.moonshot.cn/" },
            { name: "文心一言", url: "https://yiyan.baidu.com/" },
            { name: "腾讯混元", url: "https://hunyuan.tencent.com/" },
            { name: "minimax", url: "https://www.minimax.io/" },
            { name: "z.ai", url: "https://chat.z.ai/" },
            { name: "google AIstudio", url: "https://aistudio.google.com/" },
            { name: "gemini", url: "https://gemini.google.com/" },
            { name: "labs.google", url: "https://labs.google/" },
            { name: "jules.google", url: "https://jules.google.com/" },
            { name: "stitch.withgoogle", url: "https://stitch.withgoogle.com/" },
            { name: "copilot", url: "https://copilot.microsoft.com/" },
            { name: "nvidia", url: "https://build.nvidia.com/" },
            { name: "腾讯元宝", url: "https://yuanbao.tencent.com/" },
            { name: "firecrawl", url: "https://www.firecrawl.dev/" },
            { name: "mistral", url: "https://mistral.ai/" },
            { name: "groq", url: "https://groq.com/" },
            { name: "skills", url: "https://www.skills.sh/" },
            { name: "ollama", url: "https://ollama.com/" },
            { name: "zenmux", url: "https://zenmux.ai/" },
            { name: "chutes.ai", url: "https://chutes.ai/" },
            { name: "huggingface", url: "https://huggingface.co/" },
            { name: "lmarena", url: "https://lmarena.ai/" },
            { name: "is-agentic", url: "https://is-agentic.com/" },
            { name: "freeinference", url: "https://freeinference.org/" },
            { name: "grok", url: "https://grok.com/" },
            { name: "instabox", url: "https://instabox.sh/" },
            { name: "agnes-ai", url: "https://agnes-ai.com/" },
            { name: "v0", url: "https://v0.dev/" },
            { name: "Duck.ai", url: "https://duck.ai/" },
            { name: "deepseek", url: "https://www.deepseek.com/" },
            { name: "百小应医疗大模型", url: "https://ying.baichuan-ai.com/" },
            { name: "genspark.ai", url: "https://www.genspark.ai/" },
            { name: "firebase.google", url: "https://firebase.google.com/" },
            { name: "Google Flow", url: "https://flow.google.com/" },
            { name: "404s.design", url: "https://www.404s.design/" },
            { name: "streamlake.ai", url: "https://www.streamlake.ai/" },
            { name: "freebuff", url: "https://freebuff.com/" },
            { name: "ampcode", url: "https://ampcode.com/" },
            { name: "DeepAI", url: "https://deepai.org/" },
            { name: "硅基流动", url: "https://siliconflow.cn/" },
            { name: "魔塔社区", url: "https://www.modelscope.cn/" },
            { name: "讯飞星辰MaaS", url: "https://maas.xfyun.cn/" },
            { name: "youmind", url: "https://youmind.com/" },
            { name: "lovart", url: "https://www.lovart.ai/zh/home" },
            { name: "bolt.new", url: "https://bolt.new/" },
            { name: "Artificial Analysis", url: "https://artificialanalysis.ai/" },
            { name: "perchai.app", url: "https://www.perchai.app/" },
        ],
        "托管社交": [
            { name: "wasmer边缘计算", url: "https://wasmer.io/" },
            { name: "F-Droid", url: "https://f-droid.org/" },
            { name: "推特视频下载", url: "https://twitterxz.com/" },
            { name: "Instagram", url: "https://www.instagram.com" },
            { name: "render", url: "https://render.com/" },
            { name: "deno", url: "https://deno.com/deploy" },
            { name: "surge", url: "https://surge.sh/" },
            { name: "vercel", url: "https://vercel.com/" },
            { name: "netlify", url: "https://www.netlify.com/" },
            { name: "cloudzyro", url: "https://cloudzyro.com/" },
            { name: "savefrom", url: "https://zh.savefrom.net/" },
            { name: "apkmirror", url: "https://www.apkmirror.com/" },
            { name: "Reddit", url: "https://www.reddit.com" },
            { name: "油管字幕下载", url: "https://www.downloadyoutubesubtitles.com/" },
            { name: "GitHub", url: "https://github.com/" },
            { name: "油管视频下载", url: "https://www.y2mate.com/" },
            { name: "视频下载", url: "https://youtube.iiilab.com/" },
            { name: "suno", url: "https://suno.com/" },
            { name: "Appwrite", url: "https://appwrite.io/" },
            { name: "Neon", url: "https://neon.tech/" },
            { name: "Turso", url: "https://turso.tech/" },
            { name: "电影导航", url: "https://movn.ndjp.net/" },
            { name: "追剧导航", url: "https://zhuiju.ndjp.net/" },
        ],
        "实用工具": [
            { name: "MockAddress地址生成器", url: "https://mockaddress.com/" },
            { name: "privatebin在线粘贴板", url: "https://privatebin.net/" },
            { name: "dynv6", url: "https://dynv6.com/" },
            { name: "网速测试", url: "https://fast.com/" },
            { name: "Cloudns", url: "https://www.cloudns.net/" },
            { name: "Cloudflare", url: "https://www.cloudflare.com/zh-cn/" },
            { name: "一个朋友", url: "https://ygpy.net/" },
            { name: "谷歌笔记", url: "https://notebooklm.google/" },
            { name: "SenseNova Studio信息图", url: "https://unify.light-ai.top/" },
            { name: "vercel-drop", url: "https://vercel.com/drop" },
            { name: "IP查询", url: "https://ip.sb/" },
            { name: "dns.he域名托管", url: "https://dns.he.net/" },
            { name: "Site域名转发", url: "https://www.site.ac/" },
            { name: "Z-Library", url: "https://zh.go-to-library.sk/" },
            { name: "us.kg域名", url: "https://domain.digitalplat.org/" },
            { name: "Spaceship廉价域名", url: "https://www.spaceship.com/zh/" },
            { name: "namecheap廉价域名", url: "https://www.namecheap.com/" },
            { name: "racknerd", url: "https://www.racknerd.com/" },
            { name: "FontAwesome图标", url: "https://fontawesome.com/" },
            { name: "logosvg", url: "https://worldvectorlogo.com/" },
            { name: "ip清洁度查询", url: "https://scamalytics.com/" },
            { name: "test-ipv6", url: "https://test-ipv6.com/" },
            { name: "zone/ip", url: "https://html.zone/ip" },
            { name: "免费网络代理", url: "https://www.lumiproxy.com/zh-hans/online-proxy/proxysite/" },
            { name: "ipcheck", url: "https://ipcheck.ing/" },
            { name: "定时任务cron-job", url: "https://console.cron-job.org/" },
            { name: "uptimerobot", url: "https://uptimerobot.com/" },
            { name: "forwardemail", url: "https://forwardemail.net/" },
            { name: "improvmx", url: "https://improvmx.com/" },
            { name: "objectremover去水印", url: "https://www.objectremover.com/" },
            { name: "hostryDNS域名托管", url: "https://hostry.com/" },
            { name: "免费域名sitelutions", url: "https://www.sitelutions.com/" },
            { name: "免费域名changeip", url: "https://www.changeip.com/" },
            { name: "免费域名dnsexit", url: "https://dnsexit.com/" },
            { name: "免费域名gname", url: "https://www.gname.com/" },
            { name: "DNS查找nslookup", url: "https://www.nslookup.io/" },
            { name: "ping0", url: "https://ping0.cc/" },
            { name: "L53免费域名", url: "https://customer.l53.net/" },
            { name: "PDF在线工具", url: "https://tools.pdf24.org/" },
            { name: "supabase免费数据库", url: "https://supabase.com/" },
            { name: "在线代理croxyproxy", url: "https://www.croxyproxy.rocks/_zh/" },
            { name: "微信Markdown编辑器", url: "https://doocs.github.io/md/" },
            { name: "proxysite", url: "https://www.proxysite.com/" },
            { name: "serv00", url: "https://www.serv00.com/" },
            { name: "colocrossing云服务vps", url: "https://www.colocrossing.com/" },
            { name: "PicGo", url: "https://github.com/Molunerfinn/PicGo" },
            { name: "SM.MS", url: "https://smms.app/" },
            { name: "FreeImageHost", url: "https://freeimage.host/" },
            { name: "cobalt", url: "https://cobalt.tools/" },
            { name: "AI鉴定isthisai", url: "https://isthisai.com/" },
            { name: "tinywow", url: "https://tinywow.com/" },
            { name: "付费墙", url: "https://paywallbuster.com/" },
            { name: "PaywallHub", url: "https://paywallhub.ndjp.net/" },
            { name: "fmhy", url: "https://fmhy.net/" },
            { name: "remove", url: "https://www.remove.bg/" },
            { name: "picwish", url: "https://picwish.com/" },
            { name: "免费域名Stackryze", url: "https://domain.stackryze.com/" },
            { name: "免费域名HiDNS", url: "https://www.hidoha.net/" },
            { name: "pixabay", url: "https://pixabay.com/" },
            { name: "InfinityFree", url: "https://www.infinityfree.com/" },
            { name: "anyvoice", url: "https://anyvoice.net/" },
            { name: "fish.audio", url: "https://fish.audio/" },
            { name: "noizai", url: "https://noiz.ai/" },
            { name: "Design Radar设计灵感导航", url: "https://design.ndjp.net/" },
            { name: "desec免费域名", url: "https://desec.io/" },
            { name: "lovable网站生成", url: "https://lovable.dev/" },
            { name: "ndjp免费域名", url: "https://ndjp.net/" },
            { name: "dynu免费域名", url: "https://www.dynu.com/" },
            { name: "zone免费域名", url: "https://zone.id/" },
            { name: "dnshe免费域名", url: "https://my.dnshe.com/" },
            { name: "x10hosting免费托管", url: "https://x10hosting.com/" },
            { name: "nodeloc社区", url: "https://www.nodeloc.com/" },
            { name: "same复制网站", url: "https://same.new/" },
            { name: "KataBump免费域名", url: "https://katabump.com/" },
            { name: "免费域名zoneabc", url: "https://zoneabc.net/" },
            { name: "免费域名gv.uy", url: "https://nic.gv.uy/" },
            { name: "免费域名isroot", url: "https://isroot.in/" },
            { name: "subeasy字幕", url: "https://www.subeasy.ai/zh-CN" },
            { name: "知识卡片", url: "https://cardify.godsbee.com/" },
            { name: "webhostmost网站托管", url: "https://www.webhostmost.com/" },
            { name: "edgeone", url: "https://edgeone.ai/" },
            { name: "cyberpanel免费VPN", url: "https://cyberpanel.net/" },
            { name: "Stormkit", url: "https://www.stormkit.io/" },
            { name: "1984免费DNS托管", url: "https://1984.hosting/" },
            { name: "int.yt免费域名", url: "https://dash.int.yt/" },
            { name: "nssnap免费域名", url: "https://nssnap.com/" },
            { name: "devs.surf 免费域名", url: "https://devs.surf/" },
            { name: "devs.li 免费域名", url: "https://devs.li/" },
            { name: "ipv64", url: "https://ipv64.net/" },
            { name: "Zerexa Domains 免费域名", url: "https://nic.fj.kg/" },
            { name: "PinMe", url: "https://pinme.eth.limo/" },
            { name: "sms24免费接码", url: "https://sms24.me/" },
            { name: "Openverse", url: "https://openverse.org/" },
            { name: "黑客书架", url: "https://hackerbooks.qiaomu.ai/" },
        ],
        "科技资讯": [
            { name: "TechCrunch", url: "https://www.techcrunch.com" },
            { name: "Wired", url: "https://www.wired.com" },
            { name: "The Verge", url: "https://www.theverge.com" },
            { name: "Ars Technica", url: "https://arstechnica.com" },
            { name: "Engadget", url: "https://www.engadget.com" },
            { name: "科技日报", url: "https://scitechdaily.com/" },
            { name: "TechRadar", url: "https://techradar.com" },
            { name: "精彩的开源项目", url: "https://www.opensourceprojects.dev/" },
            { name: "cnbeta", url: "https://www.cnbeta.com.tw/" },
        ],
        "云存储": [
            { name: "Dropbox", url: "https://www.dropbox.com" },
            { name: "Google Drive", url: "https://drive.google.com" },
            { name: "OneDrive", url: "https://onedrive.live.com" },
            { name: "Box", url: "https://www.box.com" },
            { name: "MediaFire", url: "https://www.mediafire.com" },
            { name: "MEGA", url: "https://mega.nz" },
            { name: "PikPak", url: "https://mypikpak.com/" },
        ],
        "电子邮箱": [
            { name: "Zoho Mail企业邮箱", url: "https://www.zoho.com/mail/" },
            { name: "Outlook", url: "https://outlook.live.com" },
            { name: "cock邮箱", url: "https://cock.li/" },
            { name: "disroot邮箱", url: "https://disroot.org/" },
            { name: "ProtonMail", url: "https://www.protonmail.com" },
            { name: "tinkmail企业邮箱", url: "https://tinkmail.me/" },
            { name: "Cloudflare临时邮件", url: "https://em.bjedu.tech/" },
            { name: "临时教育邮箱", url: "https://edumail.su/" },
        ],
    };

    // --- ELEMENTS ---
    const root = document.documentElement;
    const nav = document.getElementById('category-nav');
    const linksContainer = document.getElementById('links-section');
    const themeToggle = document.getElementById('theme-toggle');
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const yearEl = document.getElementById('year');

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

        anchor.append(icon, body);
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
