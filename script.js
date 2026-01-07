let amount = 0;
const amountText = document.getElementById("amountText");
const button = document.getElementById("button");

amountText.innerText = amount;

function increaseAmount() {
    amount = amount + 1;
    amountText.innerText = amount;
}

button.onclick = increaseAmount;