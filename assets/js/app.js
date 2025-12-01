const inputCity = document.getElementById('inputCity');
const citySelect = document.getElementById('citySelect');
const suggestList = document.getElementById('suggestList');
const btnSearch = document.getElementById('btnSearch');
const btnRefresh = document.getElementById('btnRefresh');
const btnUnit = document.getElementById('btnUnit');
const currentContent = document.getElementById('currentContent');
const timestampEl = document.getElementById('timestamp');
const forecastList = document.getElementById('forecastList');
const favoritesWrap = document.getElementById('favorites');
const addFavoriteWrap = document.getElementById('addFavoriteWrap');
let unit = localStorage.getItem('unit') || 'metric';
btnUnit.textContent = unit === 'metric' ? '°C' : '°F';
citySelect.addEventListener('change', ()=>{ inputCity.value = citySelect.value; suggestList.innerHTML = ''; });
function showLoading(){ currentContent.innerHTML = '<div class="text-center py-5">Loading...</div>'; forecastList.innerHTML = ''; timestampEl.textContent = ''; addFavoriteWrap.innerHTML = ''; }
function fetchWeather(city){
  showLoading();
  return fetch(`api/weather.php?city=${encodeURIComponent(city)}`).then(r=>r.json());
}
function formatTemp(t){ if(unit==='metric') return Math.round(t)+'°C'; return Math.round((t*9/5)+32)+'°F'; }
function renderCurrent(data){
  if(!data||data.cod===404||!data.weather){ currentContent.innerHTML = '<div class="text-danger p-3">Kota tidak ditemukan.</div>'; return; }
  const icon = data.weather[0].icon;
  const name = data.name + (data.sys && data.sys.country ? ', '+data.sys.country : '');
  const temp = data.main.temp;
  const humidity = data.main.humidity;
  const wind = data.wind && data.wind.speed ? data.wind.speed : '-';
  const desc = data.weather[0].description;
  const ts = new Date((data.dt||Date.now())*1000);
  timestampEl.textContent = ts.toLocaleString();
  currentContent.innerHTML = `<div class="d-flex gap-3 align-items-center">
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" class="icon-large" alt="">
    <div>
      <h4 class="mb-0">${name}</h4>
      <div class="small-muted">${desc}</div>
      <div class="mt-2">
        <div class="h2 mb-0">${formatTemp(temp)}</div>
        <div class="small-muted">Kelembapan: ${humidity}% • Angin: ${wind} m/s</div>
      </div>
    </div>
  </div>`;
  addFavoriteWrap.innerHTML = `<button id="btnAddFav" class="btn btn-sm btn-outline-success">★ Simpan</button>`;
  document.getElementById('btnAddFav').addEventListener('click', ()=>{ saveFavorite(name.split(',')[0]); });
}
function renderForecast(forecast){
  if(!forecast || !forecast.list){ forecastList.innerHTML = '<div class="small-muted">Tidak ada data prakiraan.</div>'; return; }
  const days = {};
  forecast.list.forEach(item=>{
    const d = item.dt_txt.split(' ')[0];
    if(!days[d]) days[d]=[];
    days[d].push(item);
  });
  const keys = Object.keys(days).slice(0,5);
  forecastList.innerHTML = '';
  keys.forEach(k=>{
    const arr = days[k];
    let min = 1e9, max = -1e9;
    let main = arr[0].weather[0];
    arr.forEach(it=>{
      if(it.main.temp_min<min) min = it.main.temp_min;
      if(it.main.temp_max>max) max = it.main.temp_max;
    });
    const icon = main.icon;
    const dayLabel = new Date(k).toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'});
    const col = document.createElement('div');
    col.className = 'col-12 mb-2';
    col.innerHTML = `<div class="forecast-card d-flex align-items-center gap-3">
      <div style="width:64px"><div class="small-muted">${dayLabel}</div><img src="https://openweathermap.org/img/wn/${icon}.png" alt=""></div>
      <div class="flex-fill">
        <div class="fw-bold">${main.main}</div>
        <div class="small-muted">${formatTemp(min)} / ${formatTemp(max)}</div>
      </div>
    </div>`;
    forecastList.appendChild(col);
  });
}
function loadFavorites(){
  const fav = JSON.parse(localStorage.getItem('favCities')||'[]');
  favoritesWrap.innerHTML = '';
  fav.forEach(c=>{
    const btn = document.createElement('div');
    btn.className = 'd-flex justify-content-between align-items-center p-2 border rounded toggle-fav';
    btn.innerHTML = `<div>${c}</div><div><button class="btn btn-sm btn-outline-primary btn-use">Lihat</button> <button class="btn btn-sm btn-outline-danger btn-del">Hapus</button></div>`;
    btn.querySelector('.btn-use').addEventListener('click', ()=>{ inputCity.value = c; loadCity(c); });
    btn.querySelector('.btn-del').addEventListener('click', ()=>{
      const arr = JSON.parse(localStorage.getItem('favCities')||'[]').filter(x=>x!==c);
      localStorage.setItem('favCities', JSON.stringify(arr));
      loadFavorites();
    });
    favoritesWrap.appendChild(btn);
  });
}
function saveFavorite(city){
  if(!city) return;
  let arr = JSON.parse(localStorage.getItem('favCities')||'[]');
  if(!arr.includes(city)) arr.unshift(city);
  if(arr.length>10) arr = arr.slice(0,10);
  localStorage.setItem('favCities', JSON.stringify(arr));
  loadFavorites();
}
function loadCity(city){
  fetchWeather(city).then(payload=>{
    if(payload.error){ currentContent.innerHTML = '<div class="text-danger p-3">Error mengambil data.</div>'; return; }
    renderCurrent(payload.current);
    renderForecast(payload.forecast);
  }).catch(()=>{ currentContent.innerHTML = '<div class="text-danger p-3">Error jaringan.</div>'; });
}
btnSearch.addEventListener('click', ()=>{ const c = inputCity.value.trim(); if(c) loadCity(c); });
btnRefresh.addEventListener('click', ()=>{ const c = inputCity.value.trim(); if(c) loadCity(c); });
btnUnit.addEventListener('click', ()=>{ unit = unit==='metric' ? 'imperial' : 'metric'; localStorage.setItem('unit', unit); btnUnit.textContent = unit==='metric' ? '°C' : '°F'; const c = inputCity.value.trim(); if(c) loadCity(c); });
inputCity.addEventListener('input', ()=>{
  const q = inputCity.value.trim().toLowerCase();
  suggestList.innerHTML = '';
  if(q.length===0) return;
  const filtered = cities.filter(c=>c.toLowerCase().startsWith(q)).slice(0,10);
  filtered.forEach(x=>{
    const item = document.createElement('button');
    item.className = 'list-group-item list-group-item-action suggestion-item';
    item.textContent = x;
    item.addEventListener('click', ()=>{ inputCity.value = x; suggestList.innerHTML = ''; loadCity(x); });
    suggestList.appendChild(item);
  });
});
document.addEventListener('click', (e)=>{ if(!e.target.closest('#inputCity')) suggestList.innerHTML = ''; });
loadFavorites();
const lastCity = localStorage.getItem('lastCity');
if(lastCity){ inputCity.value = lastCity; loadCity(lastCity); }
setInterval(()=>{ const c = inputCity.value.trim(); if(c) loadCity(c); }, 300000);
window.addEventListener('beforeunload', ()=>{ if(inputCity.value.trim()) localStorage.setItem('lastCity', inputCity.value.trim()); });
