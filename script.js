document.getElementById("convertBtn").addEventListener("click", function() {
  const inputTemp = parseFloat(document.getElementById("temperatureInput").value);
  const unit = document.getElementById("unitSelect").value;
  const resultDiv = document.getElementById("result");

  if (isNaN(inputTemp)) {
    resultDiv.innerHTML = "❌ Please enter a valid number!";
    return;
  }

  let celsius, fahrenheit, kelvin;

  if (unit === "celsius") {
    celsius = inputTemp;
    fahrenheit = (inputTemp * 9/5) + 32;
    kelvin = inputTemp + 273.15;
  } else if (unit === "fahrenheit") {
    celsius = (inputTemp - 32) * 5/9;
    fahrenheit = inputTemp;
    kelvin = (inputTemp - 32) * 5/9 + 273.15;
  } else if (unit === "kelvin") {
    celsius = inputTemp - 273.15;
    fahrenheit = (inputTemp - 273.15) * 9/5 + 32;
    kelvin = inputTemp;
  }

  resultDiv.innerHTML = `🌡️ <span>${inputTemp}°${unit[0].toUpperCase()}</span> = 
    ${celsius.toFixed(2)}°C | ${fahrenheit.toFixed(2)}°F | ${kelvin.toFixed(2)}K`;
});
