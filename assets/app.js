// Menu mobile
const toggle = document.querySelector('[data-menu-toggle]');
const menu = document.querySelector('[data-menu]');

toggle?.addEventListener('click', () => {
    const open = menu.classList.toggle('hidden') === false;
    toggle.setAttribute('aria-expanded', String(open));
});

menu?.querySelectorAll('a').forEach((link) =>
    link.addEventListener('click', () => {
        menu.classList.add('hidden');
        toggle.setAttribute('aria-expanded', 'false');
    }),
);

// Header berbayang setelah digulir
const header = document.querySelector('[data-header]');
const onScroll = () => header?.classList.toggle('shadow-sm', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Animasi muncul saat bagian terlihat
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
        (entries) =>
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            }),
        { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
} else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
}

// Kalkulator harga
const calc = document.querySelector('[data-calculator]');

if (calc) {
    const data = JSON.parse(calc.dataset.pricing);
    const rupiah = (n) => 'Rp' + Math.round(n).toLocaleString('id-ID');
    const out = (key) => calc.querySelector(`[data-out="${key}"]`);
    const featureInputs = [...calc.querySelectorAll('input[name="calc_feature"]')];
    const serverInputs = [...calc.querySelectorAll('input[name="calc_server"]')];
    let summary = '';

    const update = () => {
        const features = featureInputs.filter((i) => i.checked).map((i) => i.value);
        const serverName = serverInputs.find((i) => i.checked)?.value;
        const server = data.servers.find((s) => s.name === serverName) ?? { name: '-', price: 0 };
        const featureTotal = features.length * data.featurePrice;
        const serverPrice = Number(server.price) || 0;
        const total = featureTotal + serverPrice;

        out('featuresLabel').textContent = `${features.length} fitur × ${rupiah(data.featurePrice)}`;
        out('features').textContent = rupiah(featureTotal);
        out('serverLabel').textContent = serverPrice ? `${server.name} (1 tahun)` : server.name;
        out('server').textContent = rupiah(serverPrice);
        out('renewal').textContent = serverPrice ? `${rupiah(serverPrice)}/tahun` : 'Rp0';
        out('total').textContent = rupiah(total);

        summary = [
            'Estimasi dari kalkulator website:',
            `Fitur (${features.length}): ${features.join(', ') || '-'}`,
            `Server: ${server.name}${serverPrice ? ` (${rupiah(serverPrice)}/tahun)` : ''}`,
            `Estimasi tahun pertama: ${rupiah(total)}`,
        ].join('\n');

        const link = out('waLink');
        const base = link.href.split('?')[0];
        link.href = `${base}?text=${encodeURIComponent(`Halo ${data.company}, saya ingin konsultasi.\n\n${summary}`)}`;
    };

    calc.addEventListener('change', update);
    update();

    // "Sesuaikan paket ini": isi kalkulator sesuai paket
    document.querySelectorAll('[data-pick-package]').forEach((button) =>
        button.addEventListener('click', () => {
            const pkg = data.packages[Number(button.dataset.pickPackage)];
            if (!pkg) return;
            featureInputs.forEach((i) => (i.checked = pkg.features.includes(i.value)));
            serverInputs.forEach((i) => (i.checked = i.value === pkg.server));
            update();
        }),
    );

    // "Kirim lewat form": salin ringkasan ke form kontak
    calc.querySelector('[data-send-form]')?.addEventListener('click', () => {
        const message = document.querySelector('#message');
        if (message) {
            message.value = summary + '\n\nCatatan tambahan: ';
            setTimeout(() => message.focus({ preventScroll: true }), 400);
        }
    });
}

// Form kontak (versi statis): tidak ada server, jadi pesan dikirim lewat WhatsApp
const waForm = document.querySelector('[data-wa-form]');

waForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!waForm.reportValidity()) return;

    const get = (name) => (waForm.elements[name]?.value || '').trim();
    const number = (document.querySelector('a[href^="https://wa.me/"]')?.href.match(/wa\.me\/(\d+)/) || [])[1];
    const header = [
        `Halo, saya ${get('name')}.`,
        `Email: ${get('email')}`,
        get('phone') && `WhatsApp: ${get('phone')}`,
        get('service') && `Layanan: ${get('service')}`,
    ].filter(Boolean);
    const text = `${header.join('\n')}\n\n${get('message')}`;

    window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});

// Tahun copyright otomatis
document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
