const door1 = document.getElementById('door1');
const door2 = document.getElementById('door2');
const door3 = document.getElementById('door3');
const doorMsg = document.getElementById('result');

const winningDoor = 2;

function checkDoor(doorNumber) {
    if (doorNumber === winningDoor) {
       
        doorMsg.textContent = "Correct! You found the exit! 🎉";
        doorMsg.className = "mt-3 text-center fw-bold text-success";
        
        document.getElementById('door' + doorNumber).className = "btn btn-success w-100 py-4";
    } else {
        doorMsg.textContent = "Wrong door! It's a trap! ❌";
        doorMsg.className = "mt-3 text-center fw-bold text-danger";
        
        document.getElementById('door' + doorNumber).className = "btn btn-danger w-100 py-4";
    }
}

door1.addEventListener('click', () => checkDoor(1));
door2.addEventListener('click', () => checkDoor(2));
door3.addEventListener('click', () => checkDoor(3));