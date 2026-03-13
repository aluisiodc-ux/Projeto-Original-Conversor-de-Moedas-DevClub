const convertButton = document.querySelector(".convert-button");
const currencySelect = document.querySelector(".currency-select")


function convertValues() {
    const inputCurrencyValue = document.querySelector(".input-currency").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    const currencyValueToConverted = document.querySelector(".currency-value")


    const dollarToday = 5.25
    const euroToday = 6.0
    const libraToday = 6.96
    const yenToday = 0.033
    const bitcoinToday = 377927.0


    const convertedValue = inputCurrencyValue / dollarToday

    if (currencySelect.value == "USD") {
        currencyValueToConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputCurrencyValue / dollarToday)
    }

    if (currencySelect.value == "EUR") {
        currencyValueToConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputCurrencyValue / euroToday)
    }

    if (currencySelect.value == "JPY") {
        currencyValueToConverted.innerHTML = new Intl.NumberFormat("ja-JP", {
            style: "currency",
            currency: "JPY"
        }).format(inputCurrencyValue / yenToday)
    }


    if (currencySelect.value == "GBP") {
        currencyValueToConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "GBP"
        }).format(inputCurrencyValue / libraToday)
    }

    if (currencySelect.value == "BTC") {
        currencyValueToConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "BTC"
        }).format(inputCurrencyValue / bitcoinToday)
    }


    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrencyValue)

}

function changeCurrency() {
    const currencyName = document.getElementById("currency-name")
    const currencyImg = document.querySelector(".currency-img")

    if (currencySelect.value == "USD") {
        currencyName.innerHTML = "Dólar"
        currencyImg.src = "./Assets/dollar.png"
    }

    if (currencySelect.value == "EUR") {
        currencyName.innerHTML = "Euro"
        currencyImg.src = "./Assets/euro.png"
    }
    if (currencySelect.value == "JPY") {
        currencyName.innerHTML = "Iene Japonês"
        currencyImg.src = "./Assets/Yen.png"
    }
    if (currencySelect.value == "BTC") {
        currencyName.innerHTML = "Bitcoin"
        currencyImg.src = "./Assets/bitcoin.png"
    }

    if (currencySelect.value == "GBP") {
        currencyName.innerHTML = "Libra Esterlina"
        currencyImg.src = "./Assets/libra.png"
    }


}
currencySelect.addEventListener("change", changeCurrency)
currencySelect.addEventListener("change", convertValues)
convertButton.addEventListener("click", convertValues)



