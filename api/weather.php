<?php
header('Content-Type: application/json; charset=utf-8');
$apiKey = "a0e730a9839a75086cb69c0ccbaf3fa4";
$city = isset($_GET['city']) ? trim($_GET['city']) : '';
if ($city === '') {
    echo json_encode(['error' => 'city required']);
    exit;
}
$cityEncoded = urlencode($city);
$baseCurrent = "https://api.openweathermap.org/data/2.5/weather?q={$cityEncoded}&appid={$apiKey}&units=metric&lang=id";
$baseForecast = "https://api.openweathermap.org/data/2.5/forecast?q={$cityEncoded}&appid={$apiKey}&units=metric&lang=id";
function fetchUrl($url){
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
    curl_setopt($ch, CURLOPT_TIMEOUT, 10);
    $res = curl_exec($ch);
    $err = curl_error($ch);
    curl_close($ch);
    if ($res === false) return null;
    return $res;
}
$currentRaw = fetchUrl($baseCurrent);
$forecastRaw = fetchUrl($baseForecast);
if (!$currentRaw) {
    echo json_encode(['error' => 'request failed']);
    exit;
}
$current = json_decode($currentRaw, true);
$forecast = $forecastRaw ? json_decode($forecastRaw, true) : null;
echo json_encode(['current'=>$current, 'forecast'=>$forecast]);
