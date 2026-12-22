/* Articles and site details live in content.js; interface wording lives in UI_TEXT. */
(function () {
    'use strict';

    const UI_TEXT = {
        en: {
            skip: "Skip to content",
            tagline: "The student magazine of the 1st General Lyceum of Corfu",
            nav_home: "Home",
            nav_articles: "Articles",
            nav_issues: "Issues",
            nav_columnists: "The team",
            contents_title: "In this issue",
            coming_soon: "coming soon",
            next_issue_link: "What's coming in the next issue →",
            upcoming_label: "Coming soon",
            upcoming_note: "We're working on it. Here's what's in it:",
            cover_label: "Cover",
            issues_title: "All issues",
            current_issue: "Current issue",
            issue_label: "Issue",
            articles_count: "{n} articles",
            articles_count_one: "1 article",
            back_issues: "← All issues",
            older_issues: "Older issues →",
            photo_by: "Photo: ",
            issue_not_found: "Issue not found",
            nav_contact: "Contact",
            lang_button: "ΕΛ",
            lang_label: "Ελληνικά",
            theme_to_dark: "Dark",
            theme_to_light: "Light",
            theme_label: "Switch colour theme",
            menu: "Menu",
            headlines_title: "Latest headlines",
            latest_title: "Latest articles",
            all_topics: "All",
            filter_label: "Filter by topic",
            load_more: "More stories",
            no_articles: "No articles in this topic yet.",
            read_more: "Continue reading",
            columnists_title: "The team",
            columnist_latest: "Latest:",
            by_prefix: "By ",
            newsletter_title: "The Gen Secret newsletter",
            newsletter_text: "We'll email you when a new issue is out. That's all.",
            newsletter_privacy: "How we use your email",
            email_label: "Email address",
            email_placeholder: "Your email address",
            subscribe: "Subscribe",
            nl_sending: "Sending…",
            nl_success: "Done. We'll write when the next issue is out.",
            nl_invalid: "Please enter a valid email address.",
            nl_error: "That didn't go through. Try again in a minute.",
            nl_not_configured: "Sign-ups aren't open yet.",
            footer_sections: "Sections",
            footer_legal: "Legal",
            privacy: "Privacy policy",
            cookies: "Cookies",
            privacy_title: "Privacy & cookies",
            footer_contact: "Contact",
            back_to_top: "Back to top",
            back_home: "← All stories",
            more_stories: "More stories",
            not_found_title: "Article not found",
            not_found_text: "We couldn't find that article."
        },
        gr: {
            skip: "Μετάβαση στο περιεχόμενο",
            tagline: "Το μαθητικό περιοδικό του 1ου ΓΕΛ Κέρκυρας",
            nav_home: "Αρχική",
            nav_articles: "Τα άρθρα",
            nav_issues: "Τεύχη",
            nav_columnists: "Η ομάδα",
            contents_title: "Σε αυτό το τεύχος",
            coming_soon: "σύντομα",
            next_issue_link: "Τι έρχεται στο επόμενο τεύχος →",
            upcoming_label: "Σύντομα",
            upcoming_note: "Η ομάδα μας το ετοιμάζει. Δείτε τι θα έχει:",
            cover_label: "Εξώφυλλο",
            issues_title: "Όλα τα τεύχη",
            current_issue: "Τρέχον τεύχος",
            issue_label: "Τεύχος",
            articles_count: "{n} άρθρα",
            articles_count_one: "1 άρθρο",
            back_issues: "← Όλα τα τεύχη",
            older_issues: "Παλαιότερα τεύχη →",
            photo_by: "Φωτογραφία: ",
            issue_not_found: "Το τεύχος δεν βρέθηκε",
            nav_contact: "Επικοινωνία",
            lang_button: "EN",
            lang_label: "English",
            theme_to_dark: "Σκούρο",
            theme_to_light: "Φωτεινό",
            theme_label: "Αλλαγή θέματος χρωμάτων",
            menu: "Μενού",
            headlines_title: "Τελευταία νέα",
            latest_title: "Πρόσφατα άρθρα",
            all_topics: "Όλα",
            filter_label: "Φιλτράρισμα ανά θέμα",
            load_more: "Περισσότερα άρθρα",
            no_articles: "Δεν υπάρχουν ακόμη άρθρα σε αυτό το θέμα.",
            read_more: "Συνέχεια",
            columnists_title: "Η ομάδα",
            columnist_latest: "Πρόσφατο:",
            by_prefix: "",
            newsletter_title: "Το newsletter του Gen Secret",
            newsletter_text: "Σας στέλνουμε ένα email όταν κυκλοφορεί νέο τεύχος. Μόνο αυτό.",
            newsletter_privacy: "Πώς χρησιμοποιούμε το email σας",
            email_label: "Διεύθυνση email",
            email_placeholder: "Το email σας",
            subscribe: "Εγγραφή",
            nl_sending: "Αποστολή…",
            nl_success: "Έγινε. Θα σας γράψουμε όταν βγει το επόμενο τεύχος.",
            nl_invalid: "Παρακαλώ εισάγετε έγκυρη διεύθυνση email.",
            nl_error: "Δεν έγινε η εγγραφή. Δοκιμάστε ξανά σε λίγο.",
            nl_not_configured: "Οι εγγραφές δεν έχουν ανοίξει ακόμη.",
            footer_sections: "Ενότητες",
            footer_legal: "Νομικά",
            privacy: "Πολιτική απορρήτου",
            cookies: "Cookies",
            privacy_title: "Απόρρητο και cookies",
            footer_contact: "Επικοινωνία",
            back_to_top: "Επιστροφή στην κορυφή",
            back_home: "← Όλα τα άρθρα",
            more_stories: "Περισσότερα άρθρα",
            not_found_title: "Το άρθρο δεν βρέθηκε",
            not_found_text: "Δεν βρήκαμε αυτό το άρθρο."
        }
    };

    const PAGE_SIZE = 6;

    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

    function safeGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
    function safeSet(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* ignore */ } }

    function esc(value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[c]));
    }

    let lang = safeGet('language') === 'gr' ? 'gr' : 'en';

    function t(key) {
        const v = UI_TEXT[lang][key];
        return v !== undefined ? v : (UI_TEXT.en[key] !== undefined ? UI_TEXT.en[key] : key);
    }

    function L(field) {
        if (field == null) return '';
        if (typeof field === 'object' && !Array.isArray(field)) {
            const other = lang === 'en' ? 'gr' : 'en';
            for (const k of [lang, other]) {
                if (field[k] != null && field[k] !== '') return field[k];
            }
            return '';
        }
        return field;
    }

    function localISODate() {
        const d = new Date();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    function fmtDate(iso, opts) {
        if (!iso) return '';
        const d = new Date(iso + 'T12:00:00');
        if (isNaN(d)) return '';
        return new Intl.DateTimeFormat(lang === 'gr' ? 'el-GR' : 'en-GB',
            opts || { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
    }

    const SITE = window.SITE || { name: 'Gen Secret', email: '' };
    const TOPICS = window.TOPICS || {};
    const COLUMNISTS = window.COLUMNISTS || [];
    const today = localISODate();

    const ARTICLES = (window.ARTICLES || [])
        .filter(a => a && a.id && !a.draft && (!a.date || a.date <= today))
        .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

    const ISSUES = window.ISSUES || [];
    // The current issue is the newest one that is already out (not `upcoming`).
    const PUBLISHED = ISSUES.filter(i => !i.upcoming);
    const CURRENT = PUBLISHED[0] || ISSUES[0] || {};
    const UPCOMING = ISSUES.find(i => i.upcoming);
    const issueById = id => ISSUES.find(i => i.id === id);
    const issueOf = a => issueById(a.issue) || CURRENT;
    const issueArticles = issue => ARTICLES.filter(a => issueOf(a) === issue);
    const issueUrl = issue => 'issues.html?id=' + encodeURIComponent(issue.id);

    const LEAD = ARTICLES.find(a => a.featured) || ARTICLES[0];

    const topicName = key => L(TOPICS[key]) || key || '';
    const columnistById = id => (typeof id === 'string' ? COLUMNISTS.find(c => c.id === id) : null);
    const authorIds = a => [].concat(a.author || []).filter(x => typeof x === 'string');
    const authorName = a => {
        const names = [].concat(a.author || []).map(x => { const c = columnistById(x); return c ? L(c.name) : L(x); }).filter(Boolean);
        if (names.length < 2) return names[0] || '';
        return names.slice(0, -1).join(', ') + (lang === 'gr' ? ' και ' : ' and ') + names[names.length - 1];
    };
    const articleUrl = a => 'article.html?id=' + encodeURIComponent(a.id);

    function countLabel(n) {
        return n === 1 ? t('articles_count_one') : t('articles_count').replace('{n}', n);
    }

    function metaHTML(a, withTopic) {
        const parts = [];
        if (withTopic && topicName(a.topic)) parts.push(`<span class="topic">${esc(topicName(a.topic))}</span>`);
        const name = authorName(a);
        if (name) parts.push(`<span>${esc(t('by_prefix') + name)}</span>`);
        if (a.date) parts.push(`<time datetime="${esc(a.date)}">${esc(fmtDate(a.date))}</time>`);
        return parts.join('<span class="sep" aria-hidden="true">·</span>');
    }

    function mediaHTML(a, cls, eager) {
        if (!a.image) return '';
        const focus = a.imagePosition ? ` style="object-position: ${esc(a.imagePosition)}"` : '';
        return `<div class="${cls}"><img src="${esc(a.image)}" alt="${esc(L(a.imageAlt))}"${focus} ` +
            `loading="${eager ? 'eager' : 'lazy'}" decoding="async" onerror="this.parentNode.remove()"></div>`;
    }

    function storyHTML(a) {
        const excerpt = L(a.excerpt);
        return `<article class="story">
            ${mediaHTML(a, 'story-media')}
            <h3 class="story-title"><a href="${articleUrl(a)}">${esc(L(a.title))}</a></h3>
            ${excerpt ? `<p class="story-excerpt">${esc(excerpt)}</p>` : ''}
            <p class="meta">${metaHTML(a, true)}</p>
        </article>`;
    }

    let activeTopic = 'all';
    let visibleCount = PAGE_SIZE;

    function renderHome() {
        const lead = $('#lead');
        if (LEAD) {
            const excerpt = L(LEAD.excerpt);
            const teaser = [].concat(L(LEAD.body) || []).find(p => !/^(## |### |> |- |!\[)/.test(String(p)));
            lead.innerHTML = `
                ${mediaHTML(LEAD, 'lead-media', true)}
                <div class="lead-text">
                <h1 class="lead-title"><a href="${articleUrl(LEAD)}">${esc(L(LEAD.title))}</a></h1>
                ${excerpt ? `<p class="lead-excerpt">${esc(excerpt)}</p>` : ''}
                ${!LEAD.image && teaser ? `<p class="lead-teaser">${esc(teaser)} <a class="text-link" href="${articleUrl(LEAD)}">${esc(t('read_more'))} →</a></p>` : ''}
                <p class="meta">${metaHTML(LEAD, true)}</p>
                </div>`;
        } else {
            lead.innerHTML = `<p class="empty">${esc(t('no_articles'))}</p>`;
        }

        const briefs = ARTICLES.filter(a => a !== LEAD).slice(0, 5);
        // With only one other article the sidebar looks empty, so hide it
        // and let the lead article use the full width.
        const solo = briefs.length < 2;
        $('.briefs').hidden = solo;
        $('.front').classList.toggle('is-solo', solo);
        $('#briefs').innerHTML = briefs.map(a => `
            <li>
                <a class="brief-title" href="${articleUrl(a)}">${esc(L(a.title))}</a>
                <span class="meta">${esc(topicName(a.topic))}<span class="sep" aria-hidden="true">·</span><time datetime="${esc(a.date)}">${esc(fmtDate(a.date, { day: 'numeric', month: 'short' }))}</time></span>
            </li>`).join('');

        renderContents();
        renderFilters();
        renderGrid();
        renderColumnists();
    }

    /* "In this issue". On the home cover: only sections that have articles.
       On the issue's own page (showAll): every section, and the ones without
       articles yet are marked "coming soon". */
    function contentsHTML(issue, linkFor, showAll) {
        const list = issueArticles(issue);
        return Object.keys(TOPICS).map(k => {
            const has = list.some(a => a.topic === k);
            if (!has && !showAll) return '';
            const name = `<span class="contents-name">${esc(topicName(k))}</span>`;
            const about = `<span class="contents-about">${esc(L(TOPICS[k].about))}${has ? '' : ` <span class="contents-soon">· ${esc(t('coming_soon'))}</span>`}</span>`;
            return has
                ? `<li><a href="${linkFor(k)}" data-topic="${esc(k)}">${name}${about}</a></li>`
                : `<li class="is-empty">${name}${about}</li>`;
        }).join('');
    }

    function renderContents() {
        const box = $('#contents');
        if (!box) return;
        box.innerHTML = contentsHTML(CURRENT, () => '#latest');
        box.closest('.cover-contents').hidden = !box.children.length;
        const older = $('#older-issues');
        if (older) older.hidden = PUBLISHED.length < 2;
        const next = $('#next-issue');
        if (next) {
            next.hidden = !UPCOMING;
            if (UPCOMING) next.href = issueUrl(UPCOMING);
        }
    }

    function showTopic(topic) {
        activeTopic = topic;
        visibleCount = PAGE_SIZE;
        $$('.filter').forEach(b => b.setAttribute('aria-pressed', b.dataset.topic === topic));
        renderGrid();
    }

    function renderFilters() {
        const box = $('#filters');
        const used = Object.keys(TOPICS).filter(k => ARTICLES.some(a => a.topic === k));
        const keys = ['all'].concat(used);
        box.setAttribute('aria-label', t('filter_label'));
        box.innerHTML = keys.map(k => `
            <button type="button" class="filter" data-topic="${esc(k)}" aria-pressed="${k === activeTopic}">
                ${esc(k === 'all' ? t('all_topics') : topicName(k))}
            </button>`).join('');
    }

    function gridPool() {
        return activeTopic === 'all'
            ? ARTICLES.filter(a => a !== LEAD)
            : ARTICLES.filter(a => a.topic === activeTopic);
    }

    function renderGrid() {
        const pool = gridPool();
        const items = pool.slice(0, visibleCount);
        $('#story-grid').innerHTML = items.length
            ? items.map(storyHTML).join('')
            : `<p class="empty">${esc(t('no_articles'))}</p>`;
        const more = $('#load-more');
        more.hidden = pool.length <= visibleCount;
        more.textContent = t('load_more');
    }

    function renderColumnists() {
        const section = $('#columnists');
        if (!section) return;
        if (!COLUMNISTS.length) { section.hidden = true; return; }
        const groups = [];
        COLUMNISTS.forEach(c => {
            const role = L(c.role);
            let g = groups.find(x => x.role === role);
            if (!g) groups.push(g = { role, people: [] });
            g.people.push(c);
        });
        $('#columnist-list').innerHTML = groups.map(g => `
            <section class="staff-group${g.people.length > 2 ? ' is-wide' : ''}">
                <h3 class="staff-role">${esc(g.role)}</h3>
                <ul class="staff-names">${g.people.map(c => {
                    const latest = ARTICLES.find(a => authorIds(a).includes(c.id));
                    return `<li><span class="staff-name">${esc(L(c.name))}</span>${latest
                        ? `<a class="staff-latest" href="${articleUrl(latest)}">${esc(L(latest.title))}</a>` : ''}</li>`;
                }).join('')}</ul>
            </section>`).join('');
    }

    function bindHome() {
        $('#filters').addEventListener('click', e => {
            const btn = e.target.closest('.filter');
            if (!btn) return;
            showTopic(btn.dataset.topic);
        });
        const contents = $('#contents');
        if (contents) contents.addEventListener('click', e => {
            const link = e.target.closest('a[data-topic]');
            if (link) showTopic(link.dataset.topic);
        });
        $('#load-more').addEventListener('click', () => {
            visibleCount += PAGE_SIZE;
            renderGrid();
        });
    }

    const inline = text => esc(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

    function bodyHTML(paragraphs, quote) {
        const list = [].concat(paragraphs || []);
        const html = [];
        let items = [];
        let photos = [];
        const flushPhotos = () => {
            if (photos.length === 1) {
                const [cap, src] = photos[0];
                html.push(`<figure class="article-figure body-figure"><img src="${esc(src)}" alt="${esc(cap)}" loading="lazy" onerror="this.parentNode.remove()">${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`);
            } else if (photos.length > 1) {
                html.push(`<div class="body-gallery">${photos.map(([cap, src]) =>
                    `<figure><img src="${esc(src)}" alt="${esc(cap)}" loading="lazy" onerror="this.parentNode.remove()"></figure>`).join('')}</div>`);
            }
            photos = [];
        };
        const flush = () => { if (items.length) { html.push(`<ul>${items.join('')}</ul>`); items = []; } };
        list.forEach(p => {
            const text = String(p);
            const img = text.match(/^!\[(.*?)\]\((.+?)\)$/);
            if (img) { flush(); photos.push([img[1], img[2]]); return; }
            flushPhotos();
            if (text.startsWith('- ')) { items.push(`<li>${inline(text.slice(2))}</li>`); return; }
            flush();
            if (text.startsWith('### ')) html.push(`<h3>${esc(text.slice(4))}</h3>`);
            else if (text.startsWith('## ')) html.push(`<h2>${esc(text.slice(3))}</h2>`);
            else if (text.startsWith('> ')) html.push(`<blockquote><p>${esc(text.slice(2))}</p></blockquote>`);
            else html.push(`<p>${inline(text)}</p>`);
        });
        flush();
        flushPhotos();
        if (quote) {
            const at = Math.min(2, html.length);
            html.splice(at, 0, `<aside class="pull-quote"><p>${esc(quote)}</p></aside>`);
        }
        return html.join('');
    }

    function renderArticle() {
        const box = $('#article');
        const id = new URLSearchParams(location.search).get('id');
        const a = ARTICLES.find(x => x.id === id);

        if (!a) {
            document.title = `${t('not_found_title')} — ${SITE.name}`;
            box.innerHTML = `
                <a class="back-link" href="index.html">${esc(t('back_home'))}</a>
                <header class="article-header">
                    <h1 class="article-title">${esc(t('not_found_title'))}</h1>
                    <p class="article-standfirst">${esc(t('not_found_text'))}</p>
                </header>`;
            renderMore(null);
            return;
        }

        document.title = `${L(a.title)} — ${SITE.name}`;
        const desc = $('meta[name="description"]');
        if (desc && L(a.excerpt)) desc.setAttribute('content', L(a.excerpt));

        const excerpt = L(a.excerpt);
        const name = authorName(a);
        const caption = [L(a.caption), L(a.credit) ? t('photo_by') + L(a.credit) : ''].filter(Boolean).join(' · ');
        const issue = issueOf(a);
        box.innerHTML = `
            <a class="back-link" href="index.html">${esc(t('back_home'))}</a>
            <header class="article-header">
                <h1 class="article-title">${esc(L(a.title))}</h1>
                ${excerpt ? `<p class="article-standfirst">${esc(excerpt)}</p>` : ''}
                <div class="article-byline">
                    <span class="topic">${esc(topicName(a.topic))}</span>
                    ${name ? `<strong>${esc(t('by_prefix') + name)}</strong>` : ''}
                    ${a.date ? `<time datetime="${esc(a.date)}">${esc(fmtDate(a.date))}</time>` : ''}
                    ${issue && issue.id ? `<a class="byline-issue" href="${issueUrl(issue)}">${esc(L(issue.name))}</a>` : ''}
                </div>
            </header>
            ${a.image ? `<figure class="article-figure"><img src="${esc(a.image)}" alt="${esc(L(a.imageAlt))}" onerror="this.parentNode.remove()">${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}</figure>` : ''}
            <div class="article-body${a.poem ? ' is-poem' : ''}">${bodyHTML(L(a.body), L(a.quote))}</div>`;
        renderMore(a);
    }

    function renderMore(current) {
        const grid = $('#more-grid');
        if (!grid) return;
        const others = ARTICLES.filter(a => a !== current)
            .sort((x, y) => {
                const sx = current && x.topic === current.topic ? 0 : 1;
                const sy = current && y.topic === current.topic ? 0 : 1;
                return sx - sy || String(y.date).localeCompare(String(x.date));
            })
            .slice(0, 3);
        grid.innerHTML = others.map(storyHTML).join('');
        $('#more-stories').hidden = others.length === 0;
    }

    function renderIssues() {
        const box = $('#issues-page');
        const id = new URLSearchParams(location.search).get('id');

        if (!id) {
            document.title = `${t('issues_title')} — ${SITE.name}`;
            box.innerHTML = `
                <div class="section-head"><h1>${esc(t('issues_title'))}</h1></div>
                <div class="issue-list">${ISSUES.map((issue, i) => `
                    <article class="issue-card">
                        <div class="issue-card-media">${issue.cover
                            ? `<img src="${esc(issue.cover)}" alt="${esc(L(issue.coverAlt))}" loading="lazy">`
                            : `<span class="issue-card-blank" aria-hidden="true">${esc(issue.upcoming ? t('upcoming_label') : '')}</span>`}</div>
                        <h2 class="issue-card-title"><a href="${issueUrl(issue)}">${esc(L(issue.name))}</a></h2>
                        <p class="meta">${esc(issue.upcoming ? t('upcoming_label') : [issue === CURRENT ? t('current_issue') : '', countLabel(issueArticles(issue).length)].filter(Boolean).join(' · '))}</p>
                    </article>`).join('')}
                </div>`;
            return;
        }

        const issue = issueById(id);
        if (!issue) {
            document.title = `${t('issue_not_found')} — ${SITE.name}`;
            box.innerHTML = `<a class="back-link" href="issues.html">${esc(t('back_issues'))}</a>
                <h1 class="article-title">${esc(t('issue_not_found'))}</h1>`;
            return;
        }

        document.title = `${L(issue.name)} — ${SITE.name}`;
        const list = issueArticles(issue);
        const keys = Object.keys(TOPICS).filter(k => list.some(a => a.topic === k));
        box.innerHTML = `
            <a class="back-link" href="issues.html">${esc(t('back_issues'))}</a>
            <div class="cover-inner issue-cover${issue.cover ? '' : ' no-photo'}">
                <div class="cover-head">
                    <h1 class="issue-title">${esc(L(issue.name))}</h1>
                    <p class="${issue.upcoming ? 'page-intro' : 'meta'}">${esc(issue.upcoming ? t('upcoming_note') : countLabel(list.length))}</p>
                </div>
                ${issue.cover ? `<figure class="cover-photo"><img src="${esc(issue.cover)}" alt="${esc(L(issue.coverAlt))}">${L(issue.coverCredit) ? `<figcaption class="cover-credit">${esc(L(issue.coverCredit))}</figcaption>` : ''}</figure>` : ''}
                ${keys.length || issue.upcoming ? `<nav class="cover-contents" aria-label="${esc(t('contents_title'))}">
                    <h2 class="contents-title">${esc(t('contents_title'))}</h2>
                    <ol>${contentsHTML(issue, k => '#s-' + k, !!issue.upcoming)}</ol>
                </nav>` : ''}
            </div>
            ${keys.map(k => `
                <section class="issue-section" id="s-${esc(k)}">
                    <div class="section-head">
                        <h2>${esc(topicName(k))}</h2>
                        <span class="section-about">${esc(L(TOPICS[k].about))}</span>
                    </div>
                    <div class="story-grid">${list.filter(a => a.topic === k).map(storyHTML).join('')}</div>
                </section>`).join('')}`;
    }

    function applyStaticText() {
        document.documentElement.lang = lang === 'gr' ? 'el' : 'en';
        $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
        $$('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
        $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });

        const langBtn = $('#language-toggle');
        langBtn.textContent = t('lang_button');
        langBtn.setAttribute('aria-label', t('lang_label'));
        langBtn.setAttribute('lang', lang === 'gr' ? 'en' : 'el');

        $$('[data-site="address"]').forEach(el => { el.textContent = L(SITE.address); });
        $$('[data-site="name"], .wordmark, .header-logo, .footer-wordmark').forEach(el => { el.textContent = SITE.name; });
        $$('[data-site="issue"]').forEach(el => { el.textContent = L(CURRENT.name); el.hidden = !L(CURRENT.name); });
        $$('[data-lang-block]').forEach(el => { el.hidden = el.dataset.langBlock !== lang; });
        // Headings that exist in both languages: only the visible one gets the id,
        // so links like privacy.html#cookies work in either language.
        $$('[data-anchor]').forEach(el => {
            if (el.closest('[hidden]')) el.removeAttribute('id'); else el.id = el.dataset.anchor;
        });

        const cover = $('#cover');
        if (cover) {
            cover.setAttribute('aria-label', t('cover_label'));
            const img = $('#cover-img');
            if (CURRENT.cover) {
                if (img.getAttribute('src') !== CURRENT.cover) img.src = CURRENT.cover;
                img.alt = L(CURRENT.coverAlt);
            }
            $('#cover-photo').hidden = !CURRENT.cover;
            const credit = $('#cover-credit');
            if (credit) { credit.textContent = L(CURRENT.coverCredit); credit.hidden = !L(CURRENT.coverCredit); }
        }
        $$('[data-site="email"]').forEach(el => {
            el.textContent = SITE.email || '';
            el.href = 'mailto:' + (SITE.email || '');
        });
        $$('[data-site="year"]').forEach(el => { el.textContent = new Date().getFullYear(); });

        const social = $('#social-links');
        if (social) {
            const labels = { facebook: 'Facebook', instagram: 'Instagram', twitter: 'X / Twitter' };
            const links = Object.entries(SITE.social || {}).filter(([, href]) => href);
            social.innerHTML = links.map(([k, href]) =>
                `<li><a href="${esc(href)}" target="_blank" rel="noopener">${esc(labels[k] || k)}</a></li>`).join('');
            social.hidden = links.length === 0;
        }

        updateThemeButton();
    }

    // The issue this page belongs to decides its seasonal touches (ISSUES → theme).
    function pageIssue() {
        const id = new URLSearchParams(location.search).get('id');
        if ($('#article')) { const a = ARTICLES.find(x => x.id === id); return a ? issueOf(a) : CURRENT; }
        if ($('#issues-page') && id) return issueById(id) || CURRENT;
        return CURRENT;
    }

    function render() {
        applyStaticText();
        if ($('#lead')) renderHome();
        if ($('#article')) renderArticle();
        if ($('#issues-page')) renderIssues();
        document.body.classList.toggle('theme-christmas', (pageIssue() || {}).theme === 'christmas');
        if ($('#privacy-page')) document.title = `${t('privacy_title')} — ${SITE.name}`;
        const status = $('#form-status');
        if (status) { status.textContent = ''; status.className = 'form-status'; }
    }

    const root = document.documentElement;
    const themeBtn = $('#theme-toggle');
    let isDark = root.dataset.theme === 'dark';

    function updateThemeButton() {
        themeBtn.textContent = t(isDark ? 'theme_to_light' : 'theme_to_dark');
        themeBtn.setAttribute('aria-label', t('theme_label'));
    }

    function setTheme(dark, remember) {
        isDark = dark;
        root.dataset.theme = dark ? 'dark' : 'light';
        if (remember) safeSet('theme', root.dataset.theme);
        updateThemeButton();
    }

    themeBtn.addEventListener('click', () => setTheme(!isDark, true));

    const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = e => { if (!safeGet('theme')) setTheme(e.matches, false); };
    if (systemDark.addEventListener) systemDark.addEventListener('change', onSystemChange);

    $('#language-toggle').addEventListener('click', () => {
        lang = lang === 'en' ? 'gr' : 'en';
        safeSet('language', lang);
        render();
    });

    const nav = $('#nav');
    const menuToggle = $('#menu-toggle');

    function closeMenu() {
        nav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
    }

    menuToggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

    const header = $('#header');
    const masthead = $('.cover-wordmark');
    if (!masthead) header.classList.add('is-stuck');
    else if ('IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => {
            header.classList.toggle('is-stuck', !entry.isIntersecting);
        }, { rootMargin: '-54px 0px 0px 0px' }).observe(masthead);
    }

    const form = $('#newsletter-form');
    if (form) {
        const input = $('#email', form);
        const button = $('button[type="submit"]', form);
        const status = $('#form-status', form);
        const isValid = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
        const configured = () => SITE.email && isValid(SITE.email);

        const say = (msg, kind) => {
            status.textContent = msg;
            status.className = 'form-status' + (kind ? ' is-' + kind : '');
        };

        form.addEventListener('submit', async e => {
            e.preventDefault();
            if (form.elements._honey && form.elements._honey.value) return; // honeypot field: only bots fill it

            const email = input.value.trim();
            if (!isValid(email)) {
                say(t('nl_invalid'), 'error');
                input.setAttribute('aria-invalid', 'true');
                input.focus();
                return;
            }
            input.removeAttribute('aria-invalid');
            if (!configured()) { say(t('nl_not_configured'), 'error'); return; }

            button.disabled = true;
            say(t('nl_sending'));
            try {
                const res = await fetch('https://formsubmit.co/ajax/' + SITE.email, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: JSON.stringify({
                        email: email,
                        language: lang === 'gr' ? 'Greek' : 'English',
                        page: location.href,
                        _subject: `New ${SITE.name} newsletter subscriber`,
                        _template: 'table',
                        _captcha: 'false'
                    })
                });
                const data = await res.json().catch(() => ({}));
                if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || res.status);
                say(t('nl_success'), 'success');
                form.reset();
            } catch (err) {
                say(t('nl_error'), 'error');
            } finally {
                button.disabled = false;
            }
        });
    }

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Light snow over the cover photo. Stops while the cover is off screen.
    function startSnow(box) {
        const canvas = document.createElement('canvas');
        canvas.className = 'snow';
        canvas.setAttribute('aria-hidden', 'true');
        box.appendChild(canvas);
        const ctx = canvas.getContext('2d');
        let w = 0, h = 0, flakes = [], running = false, last = 0;
        const size = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = box.clientWidth; h = box.clientHeight;
            canvas.width = w * dpr; canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const n = Math.round(w * h / 9000);
            flakes = Array.from({ length: n }, () => ({
                x: Math.random() * w, y: Math.random() * h,
                r: .8 + Math.random() * 2.2, v: 12 + Math.random() * 28,
                drift: Math.random() * Math.PI * 2, a: .55 + Math.random() * .4
            }));
        };
        const frame = now => {
            if (!running) return;
            const dt = Math.min((now - last) / 1000, .05); last = now;
            ctx.clearRect(0, 0, w, h);
            for (const f of flakes) {
                f.y += f.v * dt; f.drift += dt * .8;
                f.x += Math.sin(f.drift) * 8 * dt;
                if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
                ctx.globalAlpha = f.a;
                ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
            }
            requestAnimationFrame(frame);
        };
        const go = on => { if (on && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); } else if (!on) running = false; };
        size();
        new ResizeObserver(size).observe(box);
        new IntersectionObserver(([e]) => go(e.isIntersecting && !document.hidden)).observe(box);
        document.addEventListener('visibilitychange', () => go(!document.hidden));
    }

    // Fairy lights hung along the top edge of the footer.
    function hangLights(footer) {
        const box = document.createElement('div');
        box.className = 'lights';
        box.setAttribute('aria-hidden', 'true');
        footer.prepend(box);
        const colours = ['#f2c14e', '#4fae7a', '#f7f1e3', '#8fc6e8'];
        const draw = () => {
            const w = footer.clientWidth, step = 86, n = Math.max(3, Math.round(w / step));
            const gap = w / n;
            let d = 'M0 6', bulbs = '';
            for (let i = 0; i < n; i++) {
                const x0 = i * gap, mid = x0 + gap / 2;
                d += ` Q${mid} 26 ${x0 + gap} 6`;
                const c = colours[i % colours.length], delay = ((i * 7) % 11) / 11 * 3.2;
                bulbs += `<g transform="translate(${mid.toFixed(1)} 17)"><rect x="-2.5" y="-2" width="5" height="4" fill="#3b3833"/>` +
                    `<ellipse class="bulb" cx="0" cy="8" rx="4" ry="6.5" fill="${c}" filter="url(#glow)" style="animation-delay:-${delay.toFixed(2)}s"/></g>`;
            }
            box.innerHTML = `<svg viewBox="0 0 ${w} 40" preserveAspectRatio="none"><defs><filter id="glow" x="-1" y="-1" width="3" height="3">` +
                `<feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>` +
                `<path class="wire" d="${d}"/>${bulbs}</svg>`;
        };
        draw();
        new ResizeObserver(draw).observe(footer);
    }

    // Two gold baubles hanging from the top edge of the cover photo.
    function hangBaubles(box) {
        [{ left: '76%', drop: 96, size: 44, delay: 0 }, { left: '88%', drop: 48, size: 34, delay: -2.1 }].forEach((b, i) => {
            const el = document.createElement('div');
            el.className = 'bauble';
            el.setAttribute('aria-hidden', 'true');
            el.style.left = b.left;
            el.style.width = b.size + 'px';
            el.style.animationDelay = b.delay + 's';
            if (calm) el.style.animation = 'none';
            const top = b.drop * 34 / b.size;
            el.innerHTML = `<svg viewBox="0 0 34 ${top + 40}"><defs><radialGradient id="bg${i}" cx="35%" cy="35%" r="70%">` +
                `<stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#d9a93a"/><stop offset="1" stop-color="#7a5612"/></radialGradient></defs>` +
                `<line x1="17" y1="0" x2="17" y2="${top}" stroke="#e9dcc0" stroke-width="1"/>` +
                `<rect x="13" y="${top}" width="8" height="5" rx="1" fill="#b8913a"/>` +
                `<circle cx="17" cy="${top + 21}" r="16" fill="url(#bg${i})"/></svg>`;
            box.appendChild(el);
        });
    }

    render();
    if ($('#lead')) bindHome();
    if (document.body.classList.contains('theme-christmas')) {
        const footer = $('.site-footer');
        if (footer) hangLights(footer);
        const coverPhoto = $('#cover-photo');
        if (coverPhoto) hangBaubles(coverPhoto);
        if (coverPhoto && !calm && 'IntersectionObserver' in window) startSnow(coverPhoto);
    }
    if (location.hash) {
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (target && target.dataset.anchor) target.scrollIntoView();
    }
})();
