const input = document.getElementById("search");
const button = document.getElementById("btn");
const key = "24f082d06eab418895c42819262301";

async function getData(city) {
  const response = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=${key}&q=${city}&aqi=no`,
  );
  const data = await response.json();
  console.log(data);
}

button.addEventListener("click", () => {
  const city = input.value.trim();
  if (!city) return;
  getData(city);
  input.value = "";
});

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") button.click();
});