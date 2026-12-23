
// ==========================================
// CHUCREAM PORTFOLIO
// DREAM SKY ANIMATION
// ==========================================

"use strict";

// DOM ELEMENTS
const canvas = document.getElementById("dreamCanvas");
const ctx = canvas?.getContext("2d");

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

let width = 0;
let height = 0;
let stars = [];
let time = 0;
let animationId = null;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

// ==========================================
// CANVAS RESPONSIVE
// ==========================================

function resizeCanvas() {
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createStars();
}

// ==========================================
// CREATE STARS
// ==========================================

function createStars() {
    stars = [];

    const amount = Math.min(
        Math.floor((width * height) / 9000),
        180
    );

    for (let i = 0; i < amount; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 1.8 + 0.5,
            opacity: Math.random(),
            speed: Math.random() * 0.008 + 0.002
        });
    }
}

// ==========================================
// DRAW BACKGROUND
// ==========================================

function drawBackground() {
    const gradient = ctx.createLinearGradient(
        0, 0, 0, height
    );

    gradient.addColorStop(0, "#071323");
    gradient.addColorStop(0.55, "#102943");
    gradient.addColorStop(1, "#071323");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
}

// ==========================================
// TWINKLING STARS
// ==========================================

function drawStars() {
    stars.forEach(star => {

        star.opacity += star.speed;

        if (star.opacity >= 1 || star.opacity <= 0.2) {
            star.speed *= -1;
        }

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(243, 217, 149, ${star.opacity})`;

        ctx.shadowBlur = 10;
        ctx.shadowColor = "#d8b76a";

        ctx.fill();
    });

    ctx.shadowBlur = 0;
}

// ==========================================
// GLOWING MOON
// ==========================================

function drawMoon() {
    const x = width * 0.78;
    const y = height * 0.28;

    const radius = Math.min(width, height) * 0.09;

    const glow = ctx.createRadialGradient(
        x, y, radius * 0.2,
        x, y, radius * 2.5
    );

    glow.addColorStop(0, "rgba(243,217,149,0.25)");
    glow.addColorStop(1, "rgba(243,217,149,0)");

    ctx.fillStyle = glow;

    ctx.beginPath();
    ctx.arc(x, y, radius * 2.5, 0, Math.PI * 2);
    ctx.fill();

    const moonGradient = ctx.createRadialGradient(
        x - radius * 0.3,
        y - radius * 0.3,
        radius * 0.1,
        x,
        y,
        radius
    );

    moonGradient.addColorStop(0, "#fff5d6");
    moonGradient.addColorStop(0.6, "#e8c77e");
    moonGradient.addColorStop(1, "#a77d42");

    ctx.fillStyle = moonGradient;

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
}

// ==========================================
// DREAM SWIRL
// ==========================================

function drawSwirl(
    centerX,
    centerY,
    radius,
    color,
    speed,
    lineWidth
) {
    ctx.beginPath();

    for (let i = 0; i <= 180; i++) {

        const angle =
            (i / 180) * Math.PI * 4 + time * speed;

        const wave = Math.sin(angle * 3 + time) * 8;
        const r = radius + wave;

        const x = centerX + Math.cos(angle) * r;
        const y = centerY + Math.sin(angle) * r * 0.55;

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }

    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = "round";
    ctx.globalAlpha = 0.45;
    ctx.stroke();

    ctx.globalAlpha = 1;
}

// ==========================================
// ROLLING HILLS
// ==========================================

function drawHills() {

    ctx.beginPath();
    ctx.moveTo(0, height * 0.82);

    for (let x = 0; x <= width; x += 10) {

        const y =
            height * 0.82 +
            Math.sin(x * 0.006 + time * 0.3) * 30 +
            Math.sin(x * 0.012) * 12;

        ctx.lineTo(x, y);
    }

    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();

    const gradient = ctx.createLinearGradient(
        0, height * 0.7,
        0, height
    );

    gradient.addColorStop(0, "#183b59");
    gradient.addColorStop(1, "#081525");

    ctx.fillStyle = gradient;
    ctx.fill();
}

// ==========================================
// CYPRESS TREES
// ==========================================

function drawTree(x, y, scale) {

    ctx.save();

    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.fillStyle = "#06121f";

    ctx.beginPath();

    ctx.moveTo(0, 0);

    ctx.bezierCurveTo(
        -35, -60,
        -12, -130,
        0, -180
    );

    ctx.bezierCurveTo(
        12, -130,
        35, -60,
        0, 0
    );

    ctx.fill();

    ctx.fillRect(-3, 0, 6, 35);

    ctx.restore();
}

// ==========================================
// MAIN ANIMATION
// ==========================================

function animate() {

    if (!ctx) return;

    drawBackground();
    drawStars();
    drawMoon();

    drawSwirl(
        width * 0.7,
        height * 0.35,
        110,
        "#d8b76a",
        0.15,
        2
    );

    drawSwirl(
        width * 0.35,
        height * 0.55,
        80,
        "#4c7898",
        -0.12,
        3
    );

    drawHills();

    drawTree(width * 0.12, height * 0.85, 1.2);
    drawTree(width * 0.18, height * 0.88, 0.7);

    if (!reducedMotion) {
        time += 0.01;
        animationId = requestAnimationFrame(animate);
    }
}

// ==========================================
// PAUSE WHEN TAB IS HIDDEN
// ==========================================

function handleVisibility() {

    if (document.hidden) {

        if (animationId !== null) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }

    } else if (!reducedMotion && animationId === null) {
        animate();
    }
}

document.addEventListener(
    "visibilitychange",
    handleVisibility
);

// ==========================================
// MOBILE NAVIGATION
// ==========================================

function closeMenu() {

    navMenu?.classList.remove("show");

    menuToggle?.setAttribute(
        "aria-expanded",
        "false"
    );

}

menuToggle?.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("show");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});

navMenu?.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMenu);

});

// Close menu with Escape
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMenu();
    }

});

// ==========================================
// SCROLL REVEAL
// ==========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("active");
    });

}

// ==========================================
// RESIZE
// ==========================================

let resizeTimer;

window.addEventListener("resize", () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

        resizeCanvas();

        if (reducedMotion) {
            animate();
        }

    }, 150);

});

// ==========================================
// START
// ==========================================

resizeCanvas();

if (!document.hidden) {
    animate();
}
