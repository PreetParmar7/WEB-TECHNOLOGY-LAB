document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('helloBtn').addEventListener('click', () => {
  document.getElementById('msg').textContent = 'Hello — your site is live on GitHub Pages!';
});
