const button = document.querySelector("button")

const initialValue = document.querySelector("#initial-value")

const finalValue = document.querySelector("#final-value")

const logoResult = document.querySelector(".result-text")

const numberOfResult = document.querySelector(".number-of-result")

function buttonClicked() {
    const min = Math.floor(initialValue.value)
    const max = Math.ceil(finalValue.value)

    if(min >= max) {
        alert("O primeiro número deve ser menor que o segundo.")
    } else if(min <= 0) {
        alert("O primeiro número deve ser maior que 0.")
    } else {
        logoResult.innerHTML = "Resultado do Sorteio"
        numberOfResult.style.display = "flex"
        numberOfResult.innerHTML = Math.floor(Math.random() * (max - min + 1)) + min
    }

    
}

button.addEventListener("click", buttonClicked)