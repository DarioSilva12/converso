const button = document.querySelector(".convert-button")
const select = document.querySelector(".moeda-seleciona")

function convertValues() {
    const inputvalor = document.querySelector(".input-currency").value
    const valorEmReal = document.getElementById("valorbr")
    const valorEmDolarConvertido = document.getElementById("valoreua")

    const dolar = 5.25
    const euro = 5.86
    const libra = 6.90
    const bitcoin = 350000





    valorEmReal.innerHTML = Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputvalor)

    if (select.value == "dola") {
        valorEmDolarConvertido.innerHTML = Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputvalor / dolar)

    }

    if (select.value == "libra") {
        valorEmDolarConvertido.innerHTML = Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP"
        }).format(inputvalor / libra)
    }

    if (select.value == "bitcoin") {
        valorEmDolarConvertido.innerHTML = `BTC ${(inputvalor / bitcoin).toFixed(8)}`
    }



    if (select.value == "euro") {
        valorEmDolarConvertido.innerHTML = Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputvalor / euro)
    }

}




function changeCurrency() {
    const moedaName = document.getElementById("moeda-name")
    const logoimg = document.querySelector(".logo-eua")


    if (select.value == "dola") {

        moedaName.innerHTML = "Dólar"
        logoimg.src = "./assents/logo eua.png"

    }

    if (select.value == "libra") {
        moedaName.innerHTML = "Libra"
        logoimg.src = "./assents/libra.png"


    }

    if (select.value == "bitcoin") {
        moedaName.innerHTML = "Bitcoin"
        logoimg.src = "./assents/bitcoin.png"

    }

    if (select.value == "euro") {
        moedaName.innerHTML = "Euro"
        logoimg.src = "./assents/euro.png"


    }

    convertValues()


}

select.addEventListener("change", changeCurrency)
button.addEventListener("click", convertValues) 
