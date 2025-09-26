const convertButton = document.querySelector(".convert-button")

const currencySelect = document.querySelector(".currency-Select")

function convertValues() {
    const inputCurrecyValue = document.querySelector(".input-Currency").value
    const CurrencyValueToConvert = document.querySelector(".currency-value-To-convert")
    const CurrencyValueConverted = document.querySelector(".currency-value")
    console.log(currencySelect.value)
    const dolarToday = 5.2
    const euroToday = 6.2



    if (currencySelect.value == "dolar") {

        CurrencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: ("USD")
        }).format(inputCurrecyValue / dolarToday)

    }

    if (currencySelect.value == "euro") {
        CurrencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: ("EUR")
        }).format(inputCurrecyValue / euroToday)

    }


    CurrencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-br", {
        style: "currency",
        currency: ("BRL")
    }).format(inputCurrecyValue)

}

function changecurrency() {
    const currencyName = document.getElementById("currency-name")
    const currencyImagem = document.querySelector(".currency-img")


    if (currencySelect.value == "dolar") {
        currencyName.innerHTML = "Dolar americano"
        currencyImagem.src = "./assets/estados unidos 1.png"
    }

    if (currencySelect.value == "euro") {
        currencyName.innerHTML = "Euro"
currencyImagem.src = "./assets/euro.png"
   }

convertValues()
}

currencySelect.addEventListener("change", changecurrency)

convertButton.addEventListener("click", convertValues)


