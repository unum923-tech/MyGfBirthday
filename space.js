const starsCanvas = document.getElementById("starsCanvas");
const starsCtx = starsCanvas.getContext("2d");

function resizeStars() {
    starsCanvas.width = window.innerWidth;
    starsCanvas.height = window.innerHeight;
}
resizeStars();

const stars = [];
for (let i = 0; i < 200; i++) {
    stars.push({
        x: Math.random() * starsCanvas.width,
        y: Math.random() * starsCanvas.height,
        r: Math.random() * 1.5,
        alpha: Math.random(),
        dAlpha: Math.random() * 0.02 + 0.01
    });
}

function drawStars() {
    starsCtx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);

    stars.forEach(star => {
        starsCtx.beginPath();
        starsCtx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        starsCtx.fillStyle = `rgba(255,255,255,${star.alpha})`;
        starsCtx.fill();

        star.alpha += star.dAlpha;
        if (star.alpha >= 1 || star.alpha <= 0.1) {
            star.dAlpha = -star.dAlpha;
        }
    });
}

function animateStars() {
    drawStars();
    requestAnimationFrame(animateStars);
}

window.addEventListener("resize", resizeStars);
animateStars();
