<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Weather Dashboard</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<nav class="navbar navbar-expand-lg navbar-light bg-light py-3">
  <div class="container">
    <a class="navbar-brand fw-bold" href="#">Weather Dashboard</a>
    <div class="d-flex gap-2">
      <button id="btnTheme" class="btn btn-outline-secondary" type="button">🌙</button>
      <button id="btnUnit" class="btn btn-outline-secondary" type="button">°C</button>
    </div>
  </div>
</nav>

<div class="container my-5">
  <div class="row gy-4">
    <div class="col-lg-4">
      <div class="card p-3 shadow-sm">
        <div class="mb-3">
          <select id="citySelect" class="form-select mb-2">
            <option value="">Pilih kota</option>
            <option>Jakarta</option>
            <option>Bandung</option>
            <option>Surabaya</option>
            <option>Yogyakarta</option>
            <option>Medan</option>
            <option>Denpasar</option>
          </select>
          <div class="position-relative">
            <input id="inputCity" class="form-control" placeholder="Cari kota (misal: Jakarta)">
            <div id="suggestList" class="list-group position-absolute w-100"></div>
          </div>
        </div>

        <div class="d-flex gap-2 mb-3">
          <button id="btnSearch" class="btn btn-primary flex-fill">Cari Cuaca</button>
          <button id="btnRefresh" class="btn btn-outline-primary" title="Refresh">⟳</button>
        </div>

        <div class="mb-3">
          <h6 class="mb-2">Favorite</h6>
          <div id="favorites" class="d-flex flex-column gap-2"></div>
        </div>

        <div class="text-muted small">Auto update setiap 5 menit. Data dari OpenWeatherMap.</div>
      </div>
    </div>

    <div class="col-lg-5">
      <div id="cardCurrent" class="card p-4 shadow-sm h-100 d-flex flex-column justify-content-between">
        <div id="currentContent">
          <div id="loadingCurrent" class="text-center py-5">Siap...</div>
        </div>
        <div class="mt-3 d-flex justify-content-between align-items-center">
          <div id="timestamp" class="text-muted small"></div>
          <div id="addFavoriteWrap"></div>
        </div>
      </div>
    </div>

    <div class="col-lg-3">
      <div class="card p-3 shadow-sm h-100">
        <h6 class="mb-3">5-Day Forecast</h6>
        <div id="forecastList" class="row g-2"></div>
      </div>
    </div>
  </div>
</div>

<script src="assets/js/cities.js"></script>
<script src="assets/js/theme.js"></script>
<script src="assets/js/app.js"></script>
</body>
</html>
