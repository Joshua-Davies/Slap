const viewer = document.getElementById("viewer");
const strip = document.getElementById("strip");

const FRAME_WIDTH = 640;
const TOTAL_FRAMES = 45;

let target = 0;
let current = 0;

viewer.addEventListener("pointermove", (e) => {
  const x = e.clientX - viewer.getBoundingClientRect().left;
  target = Math.max(0, Math.min(1, x / viewer.clientWidth)) * (TOTAL_FRAMES - 1);
});

function animate() {
  current += (target - current) * 0.15;
  strip.style.transform = `translateX(${-Math.round(current) * FRAME_WIDTH}px)`;
  requestAnimationFrame(animate);
}

animate();