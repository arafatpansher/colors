document.getElementById("red").innerText = "blue";
document.getElementById("green").innerText = "yellow";
document.getElementById("blue").innerText = "red";
document.getElementById("yellow").innerText = "purple";
document.getElementById("purple").innerText = "green";

const color = prompt("Введите цвет на английском");

document.body.style.backgroundColor = color;

if (color.toLowerCase().trim() === "red") {
  console.log("Красный цвет написал пользователь");
  document.body.style.backgroundColor = "red";
}
if (color.toLowerCase().trim() === "blue") {
  console.log("Синий цвет написал пользователь");
  document.body.style.backgroundColor = "blue";
}
if (color.toLowerCase().trim() === "yellow") {
  console.log("Жёлтый цвет написал пользователь");
  document.body.style.backgroundColor = "yellow";
}
if (color.toLowerCase().trim() === "purple") {
  console.log("Фиолетовый цвет написал пользователь");
  document.body.style.backgroundColor = "purple";
}
if (color.toLowerCase().trim() === "green") {
  console.log("Зелёный цвет написал пользователь");
  document.body.style.backgroundColor = "green";
}

const validColors = [
  "red",
  "blue",
  "green",
  "yellow",
  "purple",
];

if (validColors.includes(color)) {
  document.body.style.backgroundColor = color;
  title.innerText = "Фон изменён на " + color;
} else {
  title.innerText = "Ошибка! Введите корректный цвет";
}