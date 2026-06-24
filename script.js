const convertButton = document.querySelector(".convert-button")
const moedaSelecionada = document.querySelector(".moeda-escolhida")
const moedaAtualSelecionada = document.querySelector(".moeda-inicial")


const textoMoedaAtual = document.querySelector(".valor-moeda-atual")

// começa com o taxas Zerado. Só preenche depois da API
let taxas = {};
let taxasCarregadas = false; // flag pra controlar

// 2. Função que busca as taxas - agora com base BRL direto
async function carregarTaxas() {
    try {
        convertButton.disabled = true;
        convertButton.innerText = "Carregando taxas...";

        // Essa API já retorna com base BRL, fica mais fácil
        const resposta = await fetch("https://open.er-api.com/v6/latest/BRL");
        const dados = await resposta.json();

        // Inverte as taxas porque queremos "quanto vale 1 USD em BRL"
        taxas = {
            BRL: 1,
            USD: 1 / dados.rates.USD,
            EUR: 1 / dados.rates.EUR,
            GBP: 1 / dados.rates.GBP
        };

        taxasCarregadas = true;
        console.log("Taxas carregadas:", taxas);
        if (dados.result === "success") {
        // usa as taxas
        } else {
            throw new Error("API falhou");
        }

        // Só agora libera o botão e faz a primeira conversão
        convertValues();
    }

    catch (erro) {
        console.error("Erro detalhado da API:", erro);
        alert("Não deu pra carregar as taxas. Erro: " + erro.message);
    
        // Fallback: usa taxas fixas se a API falhar
        taxas = { BRL: 1, USD: 5.14, EUR: 5.88, GBP: 6.81 };
        taxasCarregadas = true;
    convertValues();
}
     finally {
        convertButton.disabled = false;
        convertButton.innerText = "Converter";
    }
}


function convertValues(){
    // se as taxas nao forem carregadas, nem tenta converter
      if (!taxasCarregadas) {
        console.log("Aguarde, taxas ainda não carregaram");
        return;
    }
    /* inputValues - Pega o valor digitado. e o valor digitado for 10.5, o parse float completa com zero -> "10.50" .
       MoedaAtual - pega o espaço que aparece o valor digitado na area de moeda para converter.
       moedaConvertida - pega o valor da conta executada no convertedValue e poe na area da moeda convertida.*/
    const inputValues = parseFloat (document.querySelector("#valor-digitado").value) || 0;
    const moedaAtual = document.querySelector(".moeda-para-converter")
    const moedaConvertida = document.querySelector(".moeda-convertida")

    /* moedaOrigem e moedaDestino - pega o valor da moeda que vem do select ex: "EUR"*/   
    const moedaOrigem = moedaAtualSelecionada.value;
    const moedaDestino = moedaSelecionada.value;

    /* Converte o valor digitado em BRL e depois corrige para moeda convertida*/
    const valorEmBrl = inputValues *  taxas[moedaOrigem]
    const convertedValue = valorEmBrl / taxas[moedaDestino];

    if(moedaSelecionada.value == "BRL"){
         /* innerHTML serve para alterar o valores nos locais desejados conforme o valor digitado e o calculo.
         o new Intl.NumberFormat, Deixa a formatação de moeda correta.*/
       
        moedaConvertida.innerHTML = new Intl.NumberFormat("pt-BR",{
        style:"currency",
        currency: "BRL"
        
        }).format(convertedValue)
    }

    if(moedaAtualSelecionada.value == "BRL"){
        moedaAtual.innerHTML = new Intl.NumberFormat("pt-BR",{
        style:"currency",
        currency: "BRL"
        
        }).format(inputValues)
    }

    if(moedaSelecionada.value == "USD"){
      
        moedaConvertida.innerHTML = new Intl.NumberFormat("en-US",{
        style:"currency",
        currency: "USD"
        
        }).format(convertedValue)

    }

     if(moedaAtualSelecionada.value == "USD"){
        moedaAtual.innerHTML = new Intl.NumberFormat("en-US",{
        style:"currency",
        currency: "USD"
        
        }).format(inputValues)
    }

    if(moedaSelecionada.value  == "EUR"){

        moedaConvertida.innerHTML = new Intl.NumberFormat("de-DE",{
        style:"currency",
        currency: "EUR"
        
        }).format(convertedValue)

    }

     if(moedaAtualSelecionada.value == "EUR"){
        moedaAtual.innerHTML = new Intl.NumberFormat("de-DE",{
        style:"currency",
        currency: "EUR"
        
        }).format(inputValues)
    }

    if(moedaSelecionada.value == "GBP"){

        moedaConvertida.innerHTML = new Intl.NumberFormat("en-GB",{
        style:"currency",
        currency: "GBP"
        
        }).format(convertedValue)
    }

     if(moedaAtualSelecionada.value == "GBP"){
        moedaAtual.innerHTML = new Intl.NumberFormat("en-GB",{
        style:"currency",
        currency: "GBP"
        
        }).format(inputValues)
    }


}
function mudancaMoedaAtual(){

    const textoMoedaAtual = document.querySelector(".valor-moeda-atual")
    const logoMoedaAtual = document.querySelector(".moeda-atual")


    if(moedaAtualSelecionada.value == "BRL"){
        textoMoedaAtual.innerHTML = "Real";
        logoMoedaAtual.src = "./assets/img/notaReal.png"

    }

    if(moedaAtualSelecionada.value == "USD"){
         textoMoedaAtual .innerHTML = "Dolár Americano";
         logoMoedaAtual.src = "./assets/img/notaDollar.png"
        
    }

    if(moedaAtualSelecionada.value == "EUR"){
         textoMoedaAtual .innerHTML = "Euro"; 
         logoMoedaAtual.src = "./assets/img/notaEuro.png"  
    }

    if(moedaAtualSelecionada.value == "GBP"){
        textoMoedaAtual .innerHTML = "Libra";
        logoMoedaAtual.src = "./assets/img/notaLibra.png"
        
    }
    
    convertValues()
}

function mudancaMoedaConvertida(){
    const textoMoedaConvertida = document.querySelector(".valor-moeda-convertida")
    const logoMoedaConvertida = document.querySelector(".moeda-nova")


    if(moedaSelecionada.value == "BRL"){
        textoMoedaConvertida.innerHTML = "Real";
        logoMoedaConvertida.src = "./assets/img/notaReal.png"

    }

    if(moedaSelecionada.value == "USD"){
         textoMoedaConvertida.innerHTML = "Dolár Americano";
         logoMoedaConvertida.src = "./assets/img/notaDollar.png"
        
    }

    if(moedaSelecionada.value == "EUR"){
         textoMoedaConvertida.innerHTML = "Euro"; 
         logoMoedaConvertida.src = "./assets/img/notaEuro.png"  
    }

    if(moedaSelecionada.value == "GBP"){
         textoMoedaConvertida.innerHTML = "Libra";
         logoMoedaConvertida.src = "./assets/img/notaLibra.png"
       
    }
    
    convertValues()

}


convertButton.addEventListener("click", convertValues );
moedaSelecionada.addEventListener("change", mudancaMoedaConvertida)
moedaAtualSelecionada.addEventListener("change", mudancaMoedaAtual)


/* faz com que a tecla "Enter", dispare o botão converter */
const inputValor = document.querySelector("#valor-digitado");

inputValor.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault(); // evita submit de form caso exista
        convertValues();
    }
});

document.addEventListener("DOMContentLoaded", carregarTaxas);