const levelupBtn = document.getElementById('levelupBtn');
const badge = document.getElementById('badge');
const message = document.getElementById('msg');

let currentlvl = 1;
const maxlvl = 6;

function levelup(){
    if(currentlvl < maxlvl) {
        currentlvl++;

        badge.innerHTML = `<i class="bi bi-bar-chart-steps me-1"></i> Level ${currentlvl}`;
        message.textContent = `You are now at Level ${currentlvl}!`;
    }else{
        message.textContent = "Max Level Reached!";
        levelupBtn.disabled = true;
    }
}

levelupBtn.addEventListener('click', levelup);