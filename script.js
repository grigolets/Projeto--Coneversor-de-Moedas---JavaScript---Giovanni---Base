const convertButton = document.querySelector(".convert-button")
const moedaSelecionada = document.querySelector(".moeda-escolhida")
const moedaAtualSelecionada = document.querySelector(".moeda-inicial")


const textoMoedaAtual = document.querySelector(".valor-moeda-Atual")


function convertValues(){
    /* inputValues - Pega o valor digitado.
       MoedaAtual - pega o espaço que aparece o valor digitado na area de moeda para converter.
       moedaConvertida - pega o valor da conta executada no convertedValue e poe na area da moeda convertida.*/
    const inputValues = document.querySelector("#valor-digitado").value
    const moedaAtual = document.querySelector(".moeda-para-converter")
    const moedaConvertida = document.querySelector(".moeda-convertida")
    console.log(` Valor digitado : ${inputValues}`)
    console.log(moedaSelecionada.value)

    /* criei uma variavel pra dizer o valor do dollar e outra para fazer os calculos*/
    const dollarToday = 5.3;
    const euroToday = 6.4;
    const libraToday = 7.1;
    const convertedValue = inputValues / dollarToday;

    if(moedaSelecionada.value == "BRL"){
   

    }

    if(moedaSelecionada.value == "USD"){
        moedaConvertida.innerHTML = new Intl.NumberFormat("en-US",{
        style:"currency",
        currency: "USD"
        
    }).format(inputValues / dollarToday)

    }

    if(moedaSelecionada.value  == "EUR"){
        moedaConvertida.innerHTML = new Intl.NumberFormat("de-DE",{
        style:"currency",
        currency: "EUR"
        
    }).format(inputValues / euroToday)

}

    if(moedaSelecionada.value == "GBP"){
        moedaConvertida.innerHTML = new Intl.NumberFormat("en-GB",{
        style:"currency",
        currency: "GBP"
        
    }).format(inputValues / libraToday)


    }

    /* innerHTML serve para alterar o valores nos locais desejados conforme o valor digitado e o calculo.
        o new Intl.NumberFormat, Deixa a formatação de moeda correta.*/
    moedaAtual.innerHTML = new Intl.NumberFormat("pt-BR",{
        style:"currency",
        currency: "BRL"
        
    }).format(inputValues)

}
function mudancaMoedaAtual(){

    const textoMoedaAtual = document.querySelector(".valor-moeda-atual")
    const logoMoedaAtual = document.querySelector("#moeda-atual")


    if(moedaAtualSelecionada.value == "BRL"){
        textoMoedaAtual.innerHTML = "Real";
        logoMoedaAtual.src = "./assets/img/Real.png"

    }

    if(moedaAtualSelecionada.value == "USD"){
         textoMoedaAtual .innerHTML = "Dolár Americano";
         logoMoedaAtual.src = "./assets/img/Dollar.png"
        
    }

    if(moedaAtualSelecionada.value == "EUR"){
         textoMoedaAtual .innerHTML = "Euro"; 
         logoMoedaAtual.src = "./assets/img/Euro.png"  
    }

    if(moedaAtualSelecionada.value == "GBP"){
        textoMoedaAtual .innerHTML = "Libra";
        logoMoedaAtual.src = "./assets/img/libra.png"
        logoMoedaAtual.style.width = "44px" ;
    }
    
    convertValues()
}

function mudancaMoedaConvertida(){
    const textoMoedaConvertida = document.querySelector(".valor-moeda-convertida")
    const logoMoedaConvertida = document.querySelector(".moeda-nova")


    if(moedaSelecionada.value == "BRL"){
        textoMoedaConvertida.innerHTML = "Real";
        logoMoedaConvertida.src = "./assets/img/Real.png"

    }

    if(moedaSelecionada.value == "USD"){
         textoMoedaConvertida.innerHTML = "Dolár Americano";
         logoMoedaConvertida.src = "./assets/img/Dollar.png"
        
    }

    if(moedaSelecionada.value == "EUR"){
         textoMoedaConvertida.innerHTML = "Euro"; 
         logoMoedaConvertida.src = "./assets/img/Euro.png"  
    }

    if(moedaSelecionada.value == "GBP"){
         textoMoedaConvertida.innerHTML = "Libra";
         logoMoedaConvertida.src = "./assets/img/libra.png"
        logoMoedaConvertida.style.width = "44px" ;
    }
    
    convertValues()

}


convertButton.addEventListener("click", convertValues );
moedaSelecionada.addEventListener("change", mudancaMoedaConvertida)
moedaAtualSelecionada.addEventListener("change", mudancaMoedaAtual)
