/* The Platform dashboard.
   Reads the live snapshot from Firestore (document liveWork/current: the field
   payload holds the same JSON shape as data.json, and generated_at says when the
   writer last filled it), then falls back to data.json, then to the JSON inlined
   in index.html when neither can be fetched (file:// inside a packaged app).
   The header line names which source is on screen and says so when the snapshot
   is older than its own stale_after_minutes. Reading the document needs no auth:
   it is world-readable and this file only ever reads it. No dependencies and no
   external fonts. The other network calls go to the Easy Office board, and only
   when a control is pressed. */

(function () {
    'use strict';

    /* ---------- board ---------- */

    /* The board secret is never committed to the repo. This constant is a
       build-time placeholder: a gitignored config file (config.local.js) is
       generated at build from the OFFICE_SECRET environment variable and loaded
       before this file, so the real value exists only in the build output on
       his machine and in the bundle he ships. */
    var OFFICE = {
        base: 'https://easy-office-180200171366.europe-west1.run.app',
        secret: '__OFFICE_SECRET__',
        from: 'instinct',
        project: 'Research Agent'
    };

    (function () {
        var injected = window.LIVE_WORK_CONFIG && window.LIVE_WORK_CONFIG.officeSecret;
        if (typeof injected === 'string' && injected && injected !== '__OFFICE_SECRET__') {
            OFFICE.secret = injected;
        }
    })();

    function boardReady() {
        return !!OFFICE.secret && OFFICE.secret !== '__OFFICE_SECRET__';
    }

    function countMatches(list, wanted) {
        var n = 0;
        (list || []).forEach(function (item) {
            if (item && typeof item.text === 'string' && item.text.trim() === wanted) n++;
        });
        return n;
    }

    function readReplies() {
        return fetch(OFFICE.base + '/replies', {
            headers: { 'x-office-secret': OFFICE.secret }
        }).then(function (res) {
            if (!res.ok) throw { reason: 'readback', status: res.status };
            return res.json();
        }).then(function (data) {
            return (data && data.replies) || [];
        });
    }

    function wait(ms) {
        return new Promise(function (resolve) { setTimeout(resolve, ms); });
    }

    /* Count the copies of this exact text before posting, then post, then read
       the board again until the count goes up. Counting rather than searching
       keeps a repeat of the same question honest, and the retries cover a board
       that is slow to show what it just stored. A 200 alone is never treated as
       sent: the board has been dropping messages. */
    function boardSubmit(text) {
        if (!boardReady()) return Promise.reject({ reason: 'no-secret' });
        var wanted = text.trim();
        return readReplies().then(function (list) {
            var before = countMatches(list, wanted);
            return fetch(OFFICE.base + '/replies', {
                method: 'POST',
                headers: {
                    'content-type': 'application/json',
                    'x-office-secret': OFFICE.secret
                },
                body: JSON.stringify({ from: OFFICE.from, project: OFFICE.project, text: text })
            }).then(function (res) {
                if (!res.ok) throw { reason: 'http', status: res.status };
                return before;
            });
        }).then(function (before) {
            var attempt = 0;
            function check() {
                attempt++;
                return wait(attempt === 1 ? 400 : 500 * attempt).then(readReplies).then(function (list) {
                    if (countMatches(list, wanted) > before) return { verified: true };
                    if (attempt >= 4) throw { reason: 'not-on-board' };
                    return check();
                });
            }
            return check();
        });
    }

    var STATUS = {
        sending: ['warn', 'بيبعت للبورد…'],
        ok: ['ok', 'وصل البورد، واتأكد بالقراءة'],
        'no-secret': ['warn', 'النسخة دي مدمجش فيها مفتاح البورد، فما اتبعتش'],
        http: ['bad', 'البورد رفض الطلب'],
        readback: ['bad', 'البورد ما رضيش يتقرا بعد الإرسال'],
        'not-on-board': ['bad', 'البورد ما رجّعش الرسالة في القراءة، فما وصلتش'],
        network: ['bad', 'ما وصلش للبورد، يمكن الشبكة']
    };

    function setStatus(node, kind, text) {
        if (!node) return;
        node.textContent = text;
        node.className = 'status status-' + kind;
        node.hidden = false;
    }

    /* Posts to the board and only says sent when the read-back finds it. On any
       failure the words are handed back for Telegram or copying, so a broken
       board never leaves a dead button. */
    function submitToBoard(text, statusNode, onFail) {
        setStatus(statusNode, 'warn', STATUS.sending[1]);
        boardSubmit(text).then(function () {
            setStatus(statusNode, 'ok', STATUS.ok[1]);
        }).catch(function (err) {
            var reason = (err && err.reason) || 'network';
            var line = STATUS[reason] || STATUS.network;
            setStatus(statusNode, line[0], line[1]);
            showFallback(text);
            if (typeof onFail === 'function') onFail(text);
        });
    }

    var AR_NUM = new Intl.NumberFormat('en-US');
    var TONE_LABEL = { live: 'شغّال', done: 'خلص', blocked: 'متوقف', unknown: 'مش معروف' };

    function el(tag, cls, text) {
        var node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text != null) node.textContent = text;
        return node;
    }

    function fmt(value) {
        return typeof value === 'number' ? AR_NUM.format(value) : String(value);
    }

    function direction(kpi) {
        if (typeof kpi.previous !== 'number' || typeof kpi.value !== 'number') return null;
        var diff = kpi.value - kpi.previous;
        if (diff === 0) return { word: 'ثابت', cls: '', diff: 0 };
        var up = diff > 0;
        var good = kpi.better === 'up' ? up : kpi.better === 'down' ? !up : null;
        var cls = good === null ? '' : good ? 'up' : 'down';
        return { word: up ? 'أعلى' : 'أقل', cls: cls, diff: diff };
    }


    /* ---------- actions: Telegram deep link, share sheet, copy fallback ---------- */

    var TELEGRAM_HANDLE = 'easypediaBot';

    function telegramLink(text) {
        return 'https://t.me/' + TELEGRAM_HANDLE + '?text=' + encodeURIComponent(text);
    }

    function showFallback(text) {
        var box = document.getElementById('ask-fallback');
        var field = document.getElementById('ask-fallback-text');
        if (!box || !field) return;
        field.value = text;
        box.hidden = false;
    }

    function copyText(text, button) {
        var done = function () {
            if (!button) return;
            var original = button.textContent;
            button.textContent = 'اتنسخ';
            setTimeout(function () { button.textContent = original; }, 1500);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done, function () {
                var field = document.getElementById('ask-fallback-text');
                if (field) { field.value = text; }
                showFallback(text);
            });
            return;
        }
        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', 'readonly');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        try { document.execCommand('copy'); done(); } catch (e) { showFallback(text); }
        document.body.removeChild(area);
    }

    function askText(question) {
        return 'سؤال من لوحة الشغل (' + (CURRENT && CURRENT.generated_at_local ? CURRENT.generated_at_local : '') + '): ' + question;
    }

    function streamText(verb, stream) {
        return verb + ': ' + stream.name + ' — ' + (stream.headline || '') +
            ' (آخر قراءة ' + (stream.last_reading_at || '') + '، المصدر ' + (stream.source || '') + ')';
    }

    function renderAsk() {
        var form = document.getElementById('ask-form');
        if (!form) return;
        var input = document.getElementById('ask-input');
        var statusNode = document.getElementById('ask-status');
        var tg = document.getElementById('ask-telegram');

        function text() {
            var q = (input.value || '').trim();
            return askText(q || 'سؤال عن الشغل الحالي');
        }

        function syncLink() { if (tg) tg.href = telegramLink(text()); }
        if (input) input.addEventListener('input', syncLink);
        syncLink();

        form.addEventListener('submit', function (event) {
            event.preventDefault();
            var question = (input.value || '').trim();
            if (!question) { input.focus(); return; }
            var body = askText(question);
            if (tg) tg.href = telegramLink(body);
            submitToBoard(body, statusNode);
        });

        var copy = document.getElementById('ask-copy');
        if (copy) copy.addEventListener('click', function () {
            copyText(text(), copy);
        });
        var fallbackCopy = document.getElementById('ask-fallback-copy');
        if (fallbackCopy) fallbackCopy.addEventListener('click', function () {
            copyText(document.getElementById('ask-fallback-text').value, fallbackCopy);
        });
    }

    function actionButton(label, onClick) {
        var button = el('button', 'btn btn-small', label);
        button.type = 'button';
        button.addEventListener('click', onClick);
        return button;
    }

    function rowActions(stream) {
        var wrap = el('div', 'row-actions');
        var statusNode = el('span', 'status');
        statusNode.hidden = true;

        function onFail(text) {
            if (wrap.querySelector('.row-tg')) return;
            var link = document.createElement('a');
            link.className = 'btn btn-small row-tg';
            link.textContent = 'تليجرام';
            link.href = telegramLink(text);
            link.target = '_blank';
            link.rel = 'noopener';
            wrap.appendChild(link);
        }

        wrap.appendChild(actionButton('اسأل عن الستريم', function () {
            submitToBoard(askText('عن ' + stream.name + ': ' + (stream.headline || '') + '. آخر قراءة ' + (stream.last_reading_at || '') + '.'), statusNode, onFail);
        }));
        if (stream.tone === 'live') {
            wrap.appendChild(actionButton('أعد التشغيل', function () {
                submitToBoard(streamText('أعد التشغيل', stream), statusNode, onFail);
            }));
            wrap.appendChild(actionButton('وقّف', function () {
                submitToBoard(streamText('وقّف', stream), statusNode, onFail);
            }));
        }
        wrap.appendChild(statusNode);
        return wrap;
    }

    var CURRENT = null;

    var SOURCE_LABEL = {
        firestore: 'المصدر: Firestore',
        file: 'المصدر: ملف data.json',
        inline: 'المصدر: نسخة مدمجة في الصفحة'
    };

    function localStamp(iso) {
        if (!iso) return '';
        var d = new Date(iso);
        if (isNaN(d.getTime())) return '';
        try {
            return new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
                day: 'numeric', month: 'long', year: 'numeric',
                hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Africa/Cairo'
            }).format(d);
        } catch (e) {
            return iso;
        }
    }

    function clockInCairo(date) {
        try {
            return new Intl.DateTimeFormat('en-GB', {
                hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Africa/Cairo'
            }).format(date);
        } catch (e) {
            return '';
        }
    }

    /* The writer puts its own next_refresh_local in the payload. When the doc's
       generated_at is newer than that clock time the payload's line is left over
       from an older fill, so the next refresh is read off generated_at itself. */
    function nextRefresh(data, info) {
        var generated = info && info.generatedAt ? new Date(info.generatedAt) : null;
        var written = data.next_refresh_local || '';
        if (!generated || isNaN(generated.getTime())) return written;

        var match = /^(\d{1,2}):(\d{2})$/.exec(written);
        if (match) {
            var candidate = new Date(generated.getTime());
            candidate.setHours(Number(match[1]), Number(match[2]), 0, 0);
            var gap = candidate.getTime() - generated.getTime();
            if (gap > 0 && gap <= 120 * 60000) return written;
        }
        var step = Number(data.refresh_minutes || 15);
        return clockInCairo(new Date(generated.getTime() + step * 60000));
    }

    function isStale(info) {
        if (!info || !info.generatedAt) return false;
        var d = new Date(info.generatedAt);
        if (isNaN(d.getTime())) return false;
        var minutes = Number(info.staleAfterMinutes || 20);
        return (Date.now() - d.getTime()) > minutes * 60000;
    }

    function renderHeader(data, info) {
        var title = data.title || 'المنصة';
        document.getElementById('title').textContent = title;
        document.title = title;

        var stamp = localStamp(info && info.generatedAt) || data.generated_at_local || '';
        var parts = [];
        if (stamp) parts.push('آخر تحديث ' + stamp + ' بتوقيت القاهرة');
        var next = nextRefresh(data, info);
        if (next) parts.push('التحديث الجاي ' + next);
        var stale = isStale(info);
        if (stale) parts.push('قديمة: عدّت نافذة التحديث');
        var label = SOURCE_LABEL[(info && info.source) || ''] || '';
        if (label) parts.push(label);

        var meta = document.getElementById('meta');
        meta.textContent = parts.join(' · ');
        if (meta.classList) meta.classList[stale ? 'add' : 'remove']('is-stale');
    }

    function renderRule(data) {
        if (!data.rule) return;
        var box = document.getElementById('rule');
        document.getElementById('rule-title').textContent = data.rule.title || '';
        document.getElementById('rule-text').textContent = data.rule.text || '';
        box.hidden = false;
    }

    function renderKpis(data) {
        var host = document.getElementById('kpis');
        host.textContent = '';
        (data.kpis || []).forEach(function (kpi) {
            var card = el('article', 'kpi');
            card.appendChild(el('p', 'kpi-label', kpi.label));
            card.appendChild(el('p', 'kpi-value', fmt(kpi.value)));
            if (kpi.unit) card.appendChild(el('p', 'kpi-unit', kpi.unit));
            var dir = direction(kpi);
            if (dir) {
                var line = el('p', 'kpi-delta');
                var span = el('span', dir.cls, dir.diff === 0 ? 'ثابت' : (dir.diff > 0 ? '▲ ' : '▼ ') + fmt(Math.abs(dir.diff)));
                line.appendChild(span);
                line.appendChild(document.createTextNode(' من آخر قراءة (' + fmt(kpi.previous) + ')'));
                card.appendChild(line);
            }
            if (kpi.note) card.appendChild(el('p', 'kpi-note', kpi.note));
            host.appendChild(card);
        });
    }

    function renderStreamTable(data) {
        var body = document.getElementById('stream-rows');
        body.textContent = '';
        var cols = ['الستريم', 'الحالة', 'الرقم', 'آخر قراءة', 'المصدر', 'اللي واقف في طريقه'];
        (data.streams || []).forEach(function (stream) {
            var tr = el('tr');

            var tdName = el('td', 'strong', stream.name);
            tdName.setAttribute('data-label', cols[0]);
            tr.appendChild(tdName);

            var tdState = el('td');
            tdState.setAttribute('data-label', cols[1]);
            var chip = el('span', 'chip ' + (stream.tone || 'unknown'), stream.state || TONE_LABEL[stream.tone] || '');
            tdState.appendChild(chip);
            tr.appendChild(tdState);

            var tdNum = el('td', 'num', stream.headline || '—');
            tdNum.setAttribute('data-label', cols[2]);
            tr.appendChild(tdNum);

            var tdTime = el('td', 'num', stream.last_reading_at || '—');
            tdTime.setAttribute('data-label', cols[3]);
            tr.appendChild(tdTime);

            var tdSrc = el('td', null, stream.source || '—');
            tdSrc.setAttribute('data-label', cols[4]);
            tr.appendChild(tdSrc);

            var tdBlock = el('td', null, stream.blocker || 'لا شيء');
            tdBlock.setAttribute('data-label', cols[5]);
            tr.appendChild(tdBlock);

            var tdActions = el('td');
            tdActions.setAttribute('data-label', 'إجراءات');
            tdActions.appendChild(rowActions(stream));
            tr.appendChild(tdActions);

            body.appendChild(tr);
        });
    }

    function renderDetails(data) {
        var host = document.getElementById('details');
        host.textContent = '';
        (data.streams || []).forEach(function (stream, index) {
            var box = el('details', 'detail');
            if (index === 0) box.open = true;
            var summary = el('summary');
            summary.appendChild(el('span', null, stream.name));
            summary.appendChild(el('span', 'chip ' + (stream.tone || 'unknown'), stream.state || ''));
            box.appendChild(summary);
            var kv = el('div', 'kv');
            (stream.detail || []).forEach(function (row) {
                var line = el('div', 'kv-row');
                line.appendChild(el('span', 'kv-k', row.label));
                line.appendChild(el('span', 'kv-v', row.value));
                kv.appendChild(line);
            });
            box.appendChild(kv);
            host.appendChild(box);
        });
    }

    function renderUnknowns(data) {
        var body = document.getElementById('unknown-rows');
        body.textContent = '';
        var list = data.unknowns || [];
        document.getElementById('unknown-block').hidden = list.length === 0;
        list.forEach(function (item) {
            var tr = el('tr');
            var td1 = el('td', 'strong', item.what);
            td1.setAttribute('data-label', 'الرقم');
            var td2 = el('td', null, item.why);
            td2.setAttribute('data-label', 'ليه مش مقروء');
            tr.appendChild(td1);
            tr.appendChild(td2);
            body.appendChild(tr);
        });
    }

    function renderNotes(data) {
        var host = document.getElementById('notes');
        host.textContent = '';
        (data.notes || []).forEach(function (note) {
            host.appendChild(el('li', null, note));
        });
    }

    function render(data, info) {
        CURRENT = data;
        renderHeader(data, info);
        renderAsk();
        renderRule(data);
        renderKpis(data);
        renderStreamTable(data);
        renderDetails(data);
        renderUnknowns(data);
        renderNotes(data);
    }

    function inlineData() {
        var node = document.getElementById('data-fallback');
        if (!node) return null;
        try { return JSON.parse(node.textContent); } catch (e) { return null; }
    }

    /* ---------- snapshot sources ---------- */

    /* The project id and web API key are the same public values the app ships in
       src/firebase.js; they identify the project, they are not a credential. */
    var SNAPSHOT = {
        project: 'disciplined-3e309',
        key: 'AIzaSyAsfaPSuxIwR2SoHJ8RBCRQiJ6q-PbNwEU',
        doc: 'liveWork/current'
    };

    function fromFirestore(value) {
        if (!value || typeof value !== 'object') return null;
        if ('nullValue' in value) return null;
        if ('stringValue' in value) return value.stringValue;
        if ('booleanValue' in value) return value.booleanValue;
        if ('integerValue' in value) return Number(value.integerValue);
        if ('doubleValue' in value) return Number(value.doubleValue);
        if ('timestampValue' in value) return value.timestampValue;
        if ('mapValue' in value) {
            var out = {};
            var fields = (value.mapValue && value.mapValue.fields) || {};
            Object.keys(fields).forEach(function (k) { out[k] = fromFirestore(fields[k]); });
            return out;
        }
        if ('arrayValue' in value) {
            var items = (value.arrayValue && value.arrayValue.values) || [];
            return items.map(fromFirestore);
        }
        return null;
    }

    function loadSnapshot() {
        var url = 'https://firestore.googleapis.com/v1/projects/' + SNAPSHOT.project +
            '/databases/(default)/documents/' + SNAPSHOT.doc + '?key=' + SNAPSHOT.key;
        return fetch(url, { cache: 'no-store' })
            .then(function (res) {
                if (!res.ok) throw new Error('firestore ' + res.status);
                return res.json();
            })
            .then(function (doc) {
                var fields = (doc && doc.fields) || {};
                var payload = fromFirestore(fields.payload);
                if (!payload || typeof payload !== 'object') throw new Error('snapshot has no payload');
                return {
                    data: payload,
                    info: {
                        source: 'firestore',
                        generatedAt: fromFirestore(fields.generated_at) || payload.generated_at || '',
                        staleAfterMinutes: payload.stale_after_minutes
                    }
                };
            });
    }

    function loadFile() {
        return fetch('data.json', { cache: 'no-store' })
            .then(function (res) {
                if (!res.ok) throw new Error('data.json ' + res.status);
                return res.json();
            })
            .then(function (data) {
                return {
                    data: data,
                    info: {
                        source: 'file',
                        generatedAt: data.generated_at || '',
                        staleAfterMinutes: data.stale_after_minutes
                    }
                };
            });
    }

    function loadInline() {
        var data = inlineData();
        if (!data) throw new Error('no inline snapshot');
        return {
            data: data,
            info: {
                source: 'inline',
                generatedAt: data.generated_at || '',
                staleAfterMinutes: data.stale_after_minutes
            }
        };
    }

    function boot() {
        if (typeof fetch !== 'function') {
            render(loadInline().data, loadInline().info);
            return;
        }
        loadSnapshot()
            .catch(function () { return loadFile(); })
            .catch(function () { return loadInline(); })
            .then(function (snapshot) { render(snapshot.data, snapshot.info); })
            .catch(function () {
                var data = inlineData() || {};
                render(data, { source: 'inline', generatedAt: data.generated_at || '' });
            });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
