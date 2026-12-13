/* ==================================
   MRFKSTORE MANAGEMENT V3
   INTERACTIVE ENGINE
================================== */

"use strict";

/* LOADING SCREEN */

const loader = document.getElementById("loader");

window.addEventListener("load", () => {
    setTimeout(() => {
        if (loader) loader.classList.add("hidden");
    }, 1600);
});

/* LIVE CLOCK WIB */

const clock = document.getElementById("clock");

function updateClock() {
    const time = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
    }).format(new Date());

    if (clock) clock.textContent = time;
}

updateClock();
setInterval(updateClock, 1000);

/* COPYRIGHT YEAR */

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

/* DARK / LIGHT MODE */

const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const isLight = document.body.classList.toggle("light");

        themeToggle.textContent = isLight ? "☾" : "☀";
        themeToggle.setAttribute("aria-pressed", String(isLight));
    });
}

/* MOUSE SPOTLIGHT */

const cursorGlow = document.getElementById("cursor-glow");

if (cursorGlow) {
    document.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;

        cursorGlow.style.left = event.clientX + "px";
        cursorGlow.style.top = event.clientY + "px";
        cursorGlow.style.opacity = "1";
    });

    document.addEventListener("mouseout", (event) => {
        if (!event.relatedTarget) {
            cursorGlow.style.opacity = "0";
        }
    });
}

/* TYPING ANIMATION */

const typingElement = document.getElementById("typing-text");

const typingMessages = [
    "Initializing next-generation experience...",
    "Building something extraordinary...",
    "Innovation is on the way...",
    "Stay tuned for what's next..."
];

let messageIndex = 0;
let characterIndex = 0;
let deleting = false;

function typingAnimation() {
    if (!typingElement) return;

    const currentMessage = typingMessages[messageIndex];

    if (!deleting) {
        characterIndex++;

        typingElement.textContent =
            currentMessage.substring(0, characterIndex);

        if (characterIndex >= currentMessage.length) {
            deleting = true;
            setTimeout(typingAnimation, 1800);
            return;
        }
    } else {
        characterIndex--;

        typingElement.textContent =
            currentMessage.substring(0, characterIndex);

        if (characterIndex <= 0) {
            deleting = false;
            messageIndex =
                (messageIndex + 1) % typingMessages.length;
        }
    }

    setTimeout(typingAnimation, deleting ? 35 : 65);
}

typingAnimation();

/* COUNTDOWN
   Example preview target:
   January 1, 2027, 00:00 WIB
*/

const launchDate = new Date("2027-01-01T00:00:00+07:00").getTime();

const countdownElements = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds")
};

function updateCountdown() {
    const distance = Math.max(0, launchDate - Date.now());

    const days = Math.floor(distance / 86400000);
    const hours = Math.floor((distance % 86400000) / 3600000);
    const minutes = Math.floor((distance % 3600000) / 60000);
    const seconds = Math.floor((distance % 60000) / 1000);

    const values = { days, hours, minutes, seconds };

    Object.entries(values).forEach(([key, value]) => {
        const element = countdownElements[key];

        if (element) {
            element.textContent = String(value).padStart(2, "0");
        }
    });

    if (distance === 0) {
        const note = document.getElementById("countdown-note");

        if (note) {
            note.textContent = "Preview target date reached. Stay tuned!";
        }
    }
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* TERMINAL PREVIEW */

const terminalOutput = document.getElementById("terminal-output");

const terminalLines = [
    "> Initializing MTT Management interface...",
    "> Loading visual components...",
    "> Preparing interactive experience...",
    "> Checking local interface modules...",
    "> Interface initialized successfully.",
    "> Awaiting official release..."
];

let terminalIndex = 0;

function runTerminal() {
    if (!terminalOutput) return;

    if (terminalIndex >= terminalLines.length) {
        setTimeout(() => {
            terminalOutput.innerHTML = "";
            terminalIndex = 0;
            runTerminal();
        }, 5000);

        return;
    }

    const line = document.createElement("div");
    line.textContent = terminalLines[terminalIndex];

    terminalOutput.appendChild(line);

    terminalIndex++;

    setTimeout(runTerminal, 850);
}

runTerminal();

/* NEURAL NETWORK BACKGROUND */

const canvas = document.getElementById("network");

if (canvas) {
    const ctx = canvas.getContext("2d");

    if (ctx) {
        let particles = [];
        let animationId;
        let width;
        let height;

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        function resizeCanvas() {
            width = window.innerWidth;
            height = window.innerHeight;

            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            createParticles();
        }

        function createParticles() {
            particles = [];

            const count = Math.min(
                90,
                Math.max(25, Math.floor(width / 18))
            );

            for (let i = 0; i < count; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.35,
                    vy: (Math.random() - 0.5) * 0.35,
                    radius: Math.random() * 1.5 + 0.5
                });
            }
        }

        function drawNetwork() {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];

                if (!reduceMotion) {
                    p.x += p.vx;
                    p.y += p.vy;

                    if (p.x < 0 || p.x > width) p.vx *= -1;
                    if (p.y < 0 || p.y > height) p.vy *= -1;
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(56,189,248,0.65)";
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const q = particles[j];

                    const dx = p.x - q.x;
                    const dy = p.y - q.y;

                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 130) {
                        const opacity = (1 - distance / 130) * 0.16;

                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);

                        ctx.strokeStyle =
                            `rgba(56,189,248,${opacity})`;

                        ctx.lineWidth = 0.7;
                        ctx.stroke();
                    }
                }
            }

            if (!reduceMotion) {
                animationId = requestAnimationFrame(drawNetwork);
            }
        }

        let resizeTimer;

        window.addEventListener("resize", () => {
            clearTimeout(resizeTimer);

            resizeTimer = setTimeout(() => {
                cancelAnimationFrame(animationId);
                resizeCanvas();
                drawNetwork();
            }, 150);
        });

        resizeCanvas();
        drawNetwork();
    }
}

/* SMOOTH SECTION REVEAL */

if ("IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    const sections = document.querySelectorAll(".section");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08
    });

    sections.forEach(section => {
        section.style.opacity = "0";
        section.style.transform = "translateY(25px)";
        section.style.transition =
            "opacity .8s ease, transform .8s ease";

        observer.observe(section);
    });
}

console.log("MTT Management V3 initialized.");
