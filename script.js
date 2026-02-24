document.addEventListener("DOMContentLoaded", function () {

    const canvas = document.getElementById("background");
    const ctx = canvas.getContext("2d");

    const startBtn = document.getElementById("start-btn");
    const startScreen = document.getElementById("start-screen");
    const content = document.getElementById("content");
    const music = document.getElementById("music");
    const surpriseBtn = document.getElementById("surprise-btn");
    
    // Nouveaux éléments pour les animations
    const letter = document.querySelector(".letter");
    const typedTextElement = document.getElementById("typed-text");
    const countdownElement = document.getElementById("countdown");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener("resize", () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    /* ================== VARIABLES ================== */

    let stars = [];
    let hearts = [];
    let confettis = [];

    /* ================== STARS ================== */

    for (let i = 0; i < 150; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2,
            speed: Math.random() * 0.5
        });
    }

    /* ================== HEARTS ================== */

    function createHeart() {
        hearts.push({
            x: Math.random() * canvas.width,
            y: -20,
            size: 15 + Math.random() * 10,
            speed: 1 + Math.random() * 2
        });
    }

    setInterval(createHeart, 800);

    /* ================== CONFETTIS ================== */

    function createConfetti() {
        for (let i = 0; i < 120; i++) {
            confettis.push({
                x: canvas.width / 2,
                y: canvas.height / 2,
                size: 4 + Math.random() * 6,
                speedX: (Math.random() - 0.5) * 8,
                speedY: (Math.random() - 2) * 8, // Explosion vers le haut
                gravity: 0.2,
                color: `hsl(${Math.random() * 360}, 70%, 60%)` // Couleurs variées
            });
        }
    }

    /* ================== ANIMATIONS DE TEXTE ================== */

    function typeWriter(text, i, fnCallback) {
        if (i < text.length) {
            typedTextElement.innerHTML = text.substring(0, i + 1) + '<span aria-hidden="true"></span>';
            setTimeout(function() {
                typeWriter(text, i + 1, fnCallback)
            }, 100);
        } else if (typeof fnCallback == 'function') {
            setTimeout(fnCallback, 700);
        }
    }

    function startCountdown() {
        const message = "Prête pour ta surprise ?";
        countdownElement.innerText = message;
    }

    /* ================== DRAW LOOP ================== */

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 🌌 Stars
        ctx.fillStyle = "white";
        stars.forEach(star => {
            star.y += star.speed;
            if (star.y > canvas.height) star.y = 0;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fill();
        });

        // ❤️ Hearts
        hearts.forEach((heart, index) => {
            heart.y += heart.speed;
            ctx.font = heart.size + "px Arial";
            ctx.fillText("❤️", heart.x, heart.y);

            if (heart.y > canvas.height) {
                hearts.splice(index, 1);
            }
        });

        // 🎆 Confettis
        confettis.forEach((confetti, index) => {
            confetti.x += confetti.speedX;
            confetti.y += confetti.speedY;
            confetti.speedY += confetti.gravity;

            ctx.fillStyle = confetti.color;
            ctx.fillRect(confetti.x, confetti.y, confetti.size, confetti.size);

            if (confetti.y > canvas.height) {
                confettis.splice(index, 1);
            }
        });

        requestAnimationFrame(draw);
    }

    draw();

    /* ================== EVENTS ================== */

    startBtn.addEventListener("click", function () {
        startScreen.style.display = "none";
        content.classList.remove("hidden");
        
        // Lancer la musique
        music.play().catch(error => console.log("L'autostart audio a été bloqué par le navigateur"));

        // Lancer les animations dans l'ordre
        startCountdown();
        setTimeout(() => {
            typeWriter("Joyeux Anniversaire Mimi ! 🫶​🎂", 0, () => {
                // Ouvrir la lettre après le texte
                letter.classList.add("open");
            });
        }, 1000);
    });

    surpriseBtn.addEventListener("click", createConfetti);

});