// Scroll reveal using IntersectionObserver
document.addEventListener('DOMContentLoaded', function () {
    // selectors to reveal when they enter viewport
    var selectors = [
        '.banner .content',
        '.page header',
        '.title',
        '.text',
        '.templates',
        '.inline-content',
        '.inline-year',
        '.sections > *',
        '.one',
        '.two',
        '.three',
        '.four',
        '.img-page',
        '.p-page'
    ];

    var nodes = [];
    selectors.forEach(function (sel) {
        document.querySelectorAll(sel).forEach(function (el) { nodes.push(el); });
    });

    // remove duplicates while preserving order
    nodes = nodes.filter(function (el, idx) { return nodes.indexOf(el) === idx; });

    // if user prefers reduced motion, reveal everything immediately
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
        nodes.forEach(function (el) { el.classList.add('reveal', 'visible'); });
        return;
    }

    nodes.forEach(function (el) { el.classList.add('reveal'); });

    var io = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                // optionally stagger based on dataset or index
                var el = entry.target;
                var delay = parseInt(el.getAttribute('data-delay') || 0, 10);
                // fallback small stagger using dataset-index if provided
                if (!delay && el.dataset.index) delay = parseInt(el.dataset.index, 10) * 80;

                setTimeout(function () {
                    el.classList.add('visible');
                }, delay);

                // stop observing after visible
                observer.unobserve(el);
            }
        });
    }, {
    });

    // assign small data-index for mild staggering
    nodes.forEach(function (el, i) {
        if (!el.hasAttribute('data-delay')) el.dataset.index = i % 10; // cycle to avoid huge numbers
        io.observe(el);
    });
});