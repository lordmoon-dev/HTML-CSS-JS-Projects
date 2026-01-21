let inputSlider = document.getElementById("inputSlider");
let sliderValue = document.getElementById("sliderValue");
let passBox = document.querySelector(".passBox");
let uppercase = document.getElementById("uppercase");
let lowercase = document.getElementById("lowercase");
let numbers = document.getElementById("numbers");
let symbols = document.getElementById("symbols");
let generateBtn = document.getElementById("generateBtn");
let copyIcon = document.getElementById("copyIcon");

copyIcon.title = "Copy to clipboard";
copyIcon.addEventListener('click', () => {
    if (passBox.value != "" || passBox.value.length >= 1) {
        navigator.clipboard.writeText(passBox.value);
        copyIcon.innerText = "check";
        copyIcon.title = "Copied";
        setTimeout(() => {
            copyIcon.innerText = "content_copy";
            copyIcon.title = "Copy to clipboard";
        }, 1500);
    }
});

sliderValue.textContent = inputSlider.value;
inputSlider.addEventListener('input', () => {
    sliderValue.textContent = inputSlider.value;
});

generateBtn.addEventListener('click', () => {
    passBox.value = generatePassword();
});

let uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
let numberChars = "0123456789";
let symbolChars = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

function generatePassword() {
    let genPassword = "";
    let allChars = "";

    allChars += uppercase.checked ? uppercaseChars : "";
    allChars += lowercase.checked ? lowercaseChars : "";
    allChars += numbers.checked ? numberChars : "";
    allChars += symbols.checked ? symbolChars : "";

    if (allChars == "" || allChars.length == 0) {
        return genPassword;
    }
    for (let i = 0; i < inputSlider.value - 1; i++) {
        genPassword += allChars.charAt(Math.floor(Math.random() * allChars.length));
    }
    return genPassword;
}
