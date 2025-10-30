// 🌙 Theme Toggle
const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  themeBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

// ⬇️ Download Resume (Print as PDF)
document.getElementById('downloadBtn').addEventListener('click', () => {
  window.print();
});
