const counterEl = document.getElementById("counter");
const lastDhikrEl = document.getElementById("lastDhikr");
const topBtn = document.getElementById("topBtn");
const scrollProgress = document.getElementById("scrollProgress");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

let count = Number(localStorage.getItem("tasbeeh-count")) || 0;
counterEl.textContent = count;

function addDhikr(text) {
  count++;
  counterEl.textContent = count;
  lastDhikrEl.textContent = "آخر ذكر: " + text;
  localStorage.setItem("tasbeeh-count", count);
}

function resetCounter() {
  count = 0;
  counterEl.textContent = count;
  lastDhikrEl.textContent = "آخر ذكر: —";
  localStorage.setItem("tasbeeh-count", count);
}

function copyText(button) {
  const text = button.parentElement.querySelector("p").innerText;
  navigator.clipboard.writeText(text);

  button.innerText = "تم النسخ";
  setTimeout(() => {
    button.innerText = "نسخ";
  }, 1200);
}

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / height) * 100;

  scrollProgress.style.width = progress + "%";

  if (scrollTop > 500) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});