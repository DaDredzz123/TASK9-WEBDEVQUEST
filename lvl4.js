const NameInput = document.getElementById('Name');
const submitBtn = document.getElementById('submitBtn');
const result = document.getElementById('result');
const nxtbutton = document.getElementById('button')

function submit(){
    const name = NameInput.value.trim();

    if (name === ""){
        result.className = "text-danger fw-semibold";
        result.textContent = "Name is required!";
    }else{
        result.className = "text-success fw-semibold";
        result.textContent = "Thank you, " + name + "!";
    }
}

submitBtn.addEventListener('click', submit);
