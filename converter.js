const celsius = 25;
const fahrenheit = 77;

const convertedToFahrenheit = (celsius * 9 / 5) + 32;
const convertedToCelsius = (fahrenheit - 32) * 5 / 9;

console.log(celsius + "°C =", convertedToFahrenheit + "°F");
console.log(fahrenheit + "°F =", convertedToCelsius + "°C");