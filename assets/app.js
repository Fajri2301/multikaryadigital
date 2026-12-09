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

// Kuis "Cari paket yang pas"
const quiz = document.querySelector('[data-quiz]');

if (quiz) {
    const data = JSON.parse(quiz.dataset.quiz);
    const rupiah = (n) => 'Rp' + Math.round(n).toLocaleString('id-ID');
    const out = (key) => quiz.querySelector(`[data-out="${key}"]`);
    const pick = (name) => quiz.querySelector(`input[name="${name}"]:checked`)?.value;
    let summary = '';

    const update = () => {
        const pkg = data.packages[Number(pick('q_goal') ?? 1)];
        const rawat = data.rawat[Number(pick('q_change') ?? 0)];
        const site = pick('q_site') || '-';
        const from = pkg.custom ? 'mulai ' : '';
        const firstYear = pkg.price + rawat.price * 12;

        out('pkg').textContent = pkg.name;
        out('pkgWho').textContent = `Untuk ${pkg.who.toLowerCase()}`;
        out('pkgPrice').textContent = from + rupiah(pkg.price);
        out('rawatName').textContent = rawat.name;
        out('rawatPrice').textContent = `${rupiah(rawat.price)}/bulan`;
        out('total').textContent = from + rupiah(firstYear);

        summary = [
            `Paket: ${pkg.name} (${from}${rupiah(pkg.price)})`,
            `Paket Rawat: ${rawat.name} (${rupiah(rawat.price)}/bulan)`,
            `Website saat ini: ${site}`,
            `Perkiraan tahun pertama: ${from}${rupiah(firstYear)}`,
        ].join('\n');

        const link = out('waLink');
        const base = link.href.split('?')[0];
        link.href = `${base}?text=${encodeURIComponent(`Halo ${data.company}, saya ingin minta penawaran tertulis.\n\n${summary}`)}`;
    };

    quiz.addEventListener('change', update);
    update();

    // "Kirim lewat form": salin ringkasan ke form kontak
    quiz.querySelector('[data-send-form]')?.addEventListener('click', () => {
        const message = document.querySelector('#message');
        const service = document.querySelector('#service');
        const pkg = data.packages[Number(pick('q_goal') ?? 1)];
        if (service) service.value = pkg.name;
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
