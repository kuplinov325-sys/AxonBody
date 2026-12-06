let isClickScrolling = false;
let currentActiveId = 'btn-about';

function moveSlider(btn) {
    const slider = document.getElementById('nav-slider');
    if (!slider || !btn) return;
    slider.style.width = btn.offsetWidth + 'px';
    slider.style.height = btn.offsetHeight + 'px';
    slider.style.transform = `translate3d(${btn.offsetLeft}px, ${btn.offsetTop}px, 0)`;
}

function setActive(id, fromClick = false) {
    if (fromClick) isClickScrolling = true;
    if (currentActiveId === id && !fromClick) return;
    currentActiveId = id;

    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    const activeBtn = document.getElementById(id);
    if (activeBtn) {
        activeBtn.classList.add('active');
        moveSlider(activeBtn);
    }
}

window.addEventListener('scrollend', () => { isClickScrolling = false; });
window.addEventListener('wheel', () => { isClickScrolling = false; }, { passive: true });
window.addEventListener('touchstart', () => { isClickScrolling = false; }, { passive: true });

window.addEventListener('scroll', () => {
    if (isClickScrolling) return;

    const pos = window.scrollY + 180;
    const featEl = document.getElementById('sec-features');
    const specsEl = document.getElementById('sec-specs');
    const playEl = document.getElementById('sec-play');
    if (!featEl || !specsEl || !playEl) return;

    if (pos >= playEl.offsetTop) setActive('btn-play');
    else if (pos >= specsEl.offsetTop) setActive('btn-specs');
    else if (pos >= featEl.offsetTop) setActive('btn-features');
    else setActive('btn-about');
}, { passive: true });

function updateClock() {
    const clockEl = document.getElementById('bodycam-clock');
    if (!clockEl) return;
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    clockEl.innerText = `${date} ${time} REC`;
}

function initSlider() {
    const activeBtn = document.querySelector('.nav-btn.active');
    if (activeBtn) moveSlider(activeBtn);
}

setInterval(updateClock, 1000);
updateClock();
window.addEventListener('load', initSlider);
window.addEventListener('resize', initSlider);
setTimeout(initSlider, 50);
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.section-block').forEach(sec => observer.observe(sec));

function scrambleText(el) {
    if (!el || el.dataset.scrambling === '1') return;
    el.dataset.scrambling = '1';
    const original = el.dataset.orig || el.innerText;
    el.dataset.orig = original;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/%';
    let iter = 0;

    const interval = setInterval(() => {
        el.innerText = original.split('').map((ch, idx) => {
            if (ch === ' ') return ' ';
            if (idx < iter) return original[idx];
            return chars[Math.floor(Math.random() * chars.length)];
        }).join('');

        if (iter >= original.length) {
            clearInterval(interval);
            el.innerText = original;
            el.dataset.scrambling = '0';
        }
        iter += 1 / 2;
    }, 30);
}

const mainTitle = document.querySelector('h1');
if (mainTitle) {
    scrambleText(mainTitle);
    mainTitle.addEventListener('mouseenter', () => scrambleText(mainTitle));
}

const keyMap = {
    KeyW: 'KeyW', KeyA: 'KeyW', KeyS: 'KeyW', KeyD: 'KeyW',
    ShiftLeft: 'ShiftLeft', ShiftRight: 'ShiftLeft',
    KeyF: 'KeyF',
    KeyR: 'KeyR',
    KeyQ: 'KeyQ', KeyE: 'KeyQ',
    KeyC: 'KeyC', ControlLeft: 'KeyC'
};

window.addEventListener('keydown', (e) => {
    const targetCode = keyMap[e.code];
    if (!targetCode) return;
    const card = document.querySelector(`.key-card[data-key="${targetCode}"]`);
    if (card) card.classList.add('pressed');
});

window.addEventListener('keyup', (e) => {
    const targetCode = keyMap[e.code];
    if (!targetCode) return;
    const card = document.querySelector(`.key-card[data-key="${targetCode}"]`);
    if (card) card.classList.remove('pressed');
});
function openLightbox(arg1, arg2, arg3) {
    const src = typeof arg1 === 'string' ? arg1 : arg2;
    const caption = typeof arg1 === 'string' ? arg2 : arg3;

    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');
    if (!lb || !img || !cap) return;

    img.src = src;
    cap.innerText = caption || '';
    lb.classList.remove('open');
    void lb.offsetWidth; 
    lb.classList.add('open');
}

function closeLightbox() {
    const lb = document.getElementById('lightbox');
    if (lb) lb.classList.remove('open');
}
document.body.classList.add('glitch-booting');
setTimeout(() => {
    document.body.classList.remove('glitch-booting');
    const glitchEl = document.getElementById('boot-glitch');
    if (glitchEl) glitchEl.remove();
}, 1150);
function triggerMicroGlitch() {
    if (document.body.classList.contains('glitch-booting')) return;

    document.body.classList.add('micro-glitch');

    const bar = document.createElement('div');
    bar.className = 'micro-glitch-bar';
    document.body.appendChild(bar);

    setTimeout(() => {
        document.body.classList.remove('micro-glitch');
        bar.remove();
    }, 240);
}

function scheduleNextGlitch() {
    const delay = 3500 + Math.random() * 3500; // 
    setTimeout(() => {
        triggerMicroGlitch();
        scheduleNextGlitch();
    }, delay);
}

scheduleNextGlitch();
(function initBlockAssembly() {
    const blocks = document.querySelectorAll(
        '.bodycam-hud, header.full-header, .card, .box, .key-card, .screen-item, .spec-col, .devlog-item, .site-footer'
    );

    blocks.forEach((el, index) => {
    
        const parentSec = el.closest('.section-block');
        if (parentSec) {
            parentSec.style.opacity = '1';
            parentSec.style.transform = 'none';
        }

        el.style.setProperty('--build-delay', `${0.15 + index * 0.065}s`);
        el.classList.add('assemble-block');
    });
})();

