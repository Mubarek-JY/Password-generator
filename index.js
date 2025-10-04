let generatedPassword = document.getElementById("generatedPassword");
let small = document.getElementById("small");
let capital = document.getElementById("capital");
let symbol = document.getElementById("symbol");
let number = document.getElementById("number");


function psdGenerator(){
    let capitalChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let smallChars = "abcdefghijklmnopqrstuvwxyz"
    let numberChars = "1234567890"
    let symbolChars = "`!£$%^&*()_+=-[]#';/.,}{:@~?><$"

    let allowedChars = "";

    allowedChars += small.checked? smallChars : "";
    allowedChars += capital.checked? capitalChars : "";
    allowedChars += number.checked? numberChars : "";
    allowedChars += symbol.checked? symbolChars : "";

    let length = Number(document.getElementById("howLong").value);
    let password = "";

    if(length < 1){
        generatedPassword.textContent = "Password length must be at least 1!"
    }
    else if(allowedChars === ""){
                generatedPassword.textContent = "At least 1 set of characters must be selected!"
    }
    else{
        for(let i = 0; i < length; i++){
            let randomIndex = Math.floor(Math.random() * allowedChars.length);
            password += allowedChars[randomIndex];
        }
    generatedPassword.textContent = password;
    }
}


