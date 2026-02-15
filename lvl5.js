
const NumofCoins = document.getElementById('coins');
const plusButtonElement = document.getElementById('plusbtn');
const minusButtonElement = document.getElementById('minusbtn'); 

let coins = 0;

function addCoin() {
    coins++;
    NumofCoins.textContent = coins;
}

function removeCoin() {
    if (coins > 0) {
        coins--;
        NumofCoins.textContent = coins;
    }
}

plusButtonElement.addEventListener('click', addCoin);
minusButtonElement.addEventListener('click', removeCoin);