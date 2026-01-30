// Animasi angka dashboard
function animateValue(id, start, end, duration) {
  let range = end - start;
  let current = start;
  let increment = end > start ? 1 : -1;
  let stepTime = Math.abs(Math.floor(duration / range));
  let obj = document.getElementById(id);

  let timer = setInterval(function () {
    current += increment;
    obj.textContent = current.toLocaleString();
    if (current == end) clearInterval(timer);
  }, stepTime);
}

animateValue("positif", 0, 754321234, 2000);
animateValue("sembuh", 0, 720000000, 2000);
animateValue("meninggal", 0, 6800000, 2000);

// FAQ toggle
function toggleFAQ(el) {
  let p = el.querySelector("p");
  p.style.display = p.style.display === "block" ? "none" : "block";
}
