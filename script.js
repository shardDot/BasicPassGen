const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];


let genBtn = document.querySelector("#gen-btn")
let settingsBtn = document.querySelector("#settings-btn")

let settingsPanel = document.querySelector(".settings-panel")
let lengthSet = document.querySelector("#length-set")

let passwordOne = document.querySelector("#password-one")
let passwordTwo = document.querySelector("#password-two")

genBtn.addEventListener("click", function() {
    let lengthInput = lengthSet.value

    if (lengthInput <= 14) {
        passwordOne.textContent = genPassword(lengthInput)
        passwordTwo.textContent = genPassword(lengthInput)
        lengthSet.style.border = "none"
    } else {
        lengthSet.style.border = "2px solid #E11D48"
    }
})

settingsBtn.addEventListener("click", function() {
    settingsPanel.classList.toggle("hidden")
})

function genPassword(x) {
    let password = ""
    for(let i = 0; i < x; i ++) {
        let tempRandomIndex = Math.floor(Math.random() * characters.length)
        password += characters[tempRandomIndex]
    }
    return password
}