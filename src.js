let inputSlider = document.getElementById("inputSlider");
let sliderValue = document.getElementById("sliderValue");
let passBox = document.getElementById("passBox");
let lowerCase = document.getElementById("lowercase");
let UpperCase = document.getElementById("UpperCase");
let number = document.getElementById("number");
let symbol = document.getElementById("symbol");
let genBtn = document.getElementById("genBtn");
let copyIcon = document.getElementById("copyIcon");



sliderValue.textContent = inputSlider.value;
inputSlider.addEventListener('input',() => {
    sliderValue.textContent = inputSlider.value;

})

genBtn.addEventListener('click',()=>{
    passBox.value = generatePassword();
})

let UpperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let lowerChars = "abcdefghijklmnopqrstuvwxyz"
let numbers = "0123456789"
let symbols = "~!@#$%^&*"

// function to generate password
function generatePassword(){
    let genPassword = "";
    let allChars = "";

    allChars += lowerCase.checked ? lowerChars : "";
    allChars += UpperCase.checked ? UpperChars : "";
    allChars += number.checked ? numbers : "";
    allChars += symbol.checked ? symbols : "";


    for(let i = 1;i<=inputSlider.value;i++){

    genPassword += allChars.charAt(Math.floor(Math.random() * allChars.length));
    }
    
    return genPassword;
}

copyIcon.addEventListener('click',()=>{
    if(passBox.value != "" || passBox.value.length >=1){
        
        navigator.clipboard.writeText(passBox.value);
        copyIcon.innerText = "check";
        copyIcon.title = "Password Copied";
        setTimeout(()=>{
            copyIcon.innerHTML = "content_copy";
            copyIcon.title = "";
        },3000)
    }
})

