const themeBtn = document.getElementById('btnTheme');
const root = document.documentElement;
function applyTheme(t){
  if(t==='dark') document.body.classList.add('dark'); else document.body.classList.remove('dark');
  themeBtn.textContent = t==='dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', t);
}
const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);
themeBtn.addEventListener('click', ()=>{
  const now = document.body.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(now);
});
