"use strict";

let counter = 0;
const result = document.getElementById("result");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const alertBox = document.getElementById("alert-box");

const resultBackground = () => {
    result.style.background = counter > 0 ? "yellow" : (counter < 0 ? "green" : "red");
}

const buttonDisable = () => {
    plus.disabled = counter === 10;
    minus.disabled = counter === -10;

    if (counter === 10 || counter === -10) {
        alertBox.textContent = "вы достигли экстремального значения";
    } else {
        alertBox.textContent = ""; // Очищаем окно, если значение в пределах нормы
    }
}

plus.addEventListener("click", () => {
    counter++;
    result.textContent = counter;
    resultBackground();
    buttonDisable();
});

minus.addEventListener("click", () => {
    counter--;
    result.textContent = counter;
    resultBackground();
    buttonDisable();
});



