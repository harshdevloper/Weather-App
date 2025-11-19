
document.getElementById("searchBtn").addEventListener("click", getWeather);
function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (city === "") {
    alert("Please enter a city name.");
    return;
  } 

  fetch(`http://api.weatherapi.com/v1/current.json?key=123d7e514acd4863b0841109251911&q=${city}&aqi=yes`)
    .then((rawData) => {
      return rawData.json();
    })
    .then((data) => {
      console.log(data);
      document.getElementById("cityName").textContent = data.location.name;
      document.getElementById("temp").textContent = `Temperature: ${data.current.temp_c}°C`;
      document.getElementById("condition").textContent = `Condition: ${data.current.condition.text}`;
      document.getElementById("humidity").textContent = `Humidity: ${data.current.humidity}%`;
      document.getElementById("wind").textContent = `Wind: ${data.current.wind_kph} km/h`;
    });
}