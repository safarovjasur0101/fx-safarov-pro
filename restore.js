

(() => {
    const aiTitle = 'AI tahlil';

    register14(
        'brain',
        aiTitle,
        'AI analysis',
        'ИИ-анализ',
        'Tarixiy shamlar · AI izohi',
        p => {
            const c = card(
                p,
                aiTitle,
                'Tarixiy grafiklarni AI yordamida o‘rganish.'
            );

            const symbol = add(c, 'select');

            ['XAU/USD', 'EUR/USD', 'GBP/USD'].forEach(s => {
                const option = add(symbol, 'option', s);
                option.value = s;
            });

            const interval = add(c, 'select');

            ['1min', '5min', '15min', '1h'].forEach(s => {
                const option = add(interval, 'option', s);
                option.value = s;
            });

            const out = add(c, 'p', '');
            out.setAttribute('role', 'status');
            out.style.whiteSpace = 'pre-wrap';

            let busy = false;

            btn(c, 'AI tahlil qilish', async () => {
                if (busy) return;

                const initData =
                    window.Telegram?.WebApp?.initData;

                if (!initData) {
                    out.textContent =
                        'Mini Appni Telegram orqali oching.';
                    return;
                }

                busy = true;
                out.textContent = 'AI tahlil qilmoqda...';

                try {
                    const url = new URL(
                        '/analysis',
                        window.FS_CONFIG.aiApiUrl
                    );

                    url.searchParams.set(
                        'symbol', symbol.value
                    );

                    url.searchParams.set(
                        'interval', interval.value
                    );

                    const response = await fetch(url, {
                        headers: {
                            'X-Telegram-Init': initData
                        }
                    });

                    const data = await response.json();

                    if (!response.ok || data.error) {
                        throw new Error(
                            data.error || 'API xatosi'
                        );
                    }

                    const result =
                        data.analysis ??
                        data.response ??
                        data.text ??
                        data;

                    out.textContent =
                        typeof result === 'string'
                        ? result
                        : JSON.stringify(result, null, 2);

                } catch (error) {
                    out.textContent =
                        'Xatolik: ' + error.message;
                } finally {
                    busy = false;
                }
            });

            add(c, 'p',
                'Faqat o‘quv va tarixiy tahlil uchun.',
                'muted'
            );
        }
    );

    const prev = render;

    render = function () {
        prev();

        const host = $('tiles');
        if (!host) return;

        const tile = [...host.children].find(e =>
            e.querySelector('strong')?.textContent === tr(aiTitle) ||
            e.querySelector('strong')?.textContent === aiTitle
        );

        const first = host.querySelector('.feature');

        if (tile && first) {
            first.after(tile);
            tile.style.gridColumn = '1 / -1';
        }
    };

    render();
})();
