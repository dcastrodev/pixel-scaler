const primeiroInput = document.querySelector("input[placeholder='px']")
const segundoInput = document.getElementById("porcento")
const letreiro = document.querySelector(".ampliador button span")
const cadeadoFechado = document.getElementsByClassName("fa-lock")[0]
const cadeadoAberto= document.getElementsByClassName("fa-lock-open")[0]

const btnTravar = document.getElementById("btnTravar")

console.log(primeiroInput)
console.log(segundoInput)
const valorFinal = document.getElementById("valor")


let valor1 = 0;
let valor2 = 0;

console.log(segundoInput.value)




let atualizarCampo = () => valorFinal.innerText = Number((valor1 +(valor1 * valor2)).toFixed(3)) + " px"

primeiroInput.addEventListener('change', function(event){
    primeiroInput.value = primeiroInput.value < 0 ? "0" : primeiroInput.value
    valor1 = Number(primeiroInput.value)
    atualizarCampo()
})


segundoInput.addEventListener('change', function(event){
    segundoInput.value = segundoInput.value < 0 ? "0": segundoInput.value
    valor2 = Number(segundoInput.value / 100);
    atualizarCampo()
})

let abriu = false;
btnTravar.addEventListener('click', ()=>{
    btnTravar.classList.toggle("fechado")
    letreiro.classList.toggle("letreiroFechado")

    if(abriu == false){
        letreiro.textContent = "Travado"
        cadeadoAberto.style.display = "none"
        cadeadoFechado.style.display = "block"
        segundoInput.disabled = true
        
    }else{
        letreiro.textContent = "Aberto"
        cadeadoAberto.style.display = "block"
        cadeadoFechado.style.display = "none"
        segundoInput.disabled = false
    }
    abriu===false? abriu = true : abriu = false;
})


// ---- Botão toggle do Modo "ampliar/reduzir"

const titulo = document.getElementsByTagName("h2")[0]
const calculoTexto = document.querySelector("ul li:nth-child(1)")
const exemploTexto = document.querySelector("ul li:nth-child(3)")
let checkboxToggle = document.getElementById("marcado")
let icone = document.getElementById("icone")
const textoPorcentagem = document.getElementById("textoPorcentagem")
let toggle = false;


function reduzir(){
    if(toggle === false){
        titulo.textContent = "Redutor de Pixel"
        calculoTexto.textContent = "* Valor Final = valor - porcentagem de aumento do valor."
        exemploTexto.textContent = "* Ex: Zoom-out com 90% no navegador, representa 10% de redução."
        textoPorcentagem.textContent = "% de Redução"
        icone.textContent = "-"
        atualizarCampo = () => valorFinal.innerText = Number((valor1 -(valor1 * valor2)).toFixed(3)) + " px"
        atualizarCampo()
        toggle = true
    }else{
        titulo.textContent = "Ampliador de Pixel"
        calculoTexto.textContent = "* Valor Final = valor + porcentagem de aumento do valor."
        exemploTexto.textContent = "* Ex: Zoom-in de 110%, representa 10% de aumento."
        textoPorcentagem.textContent = "% de Aumento"
        icone.textContent = "+"
        atualizarCampo = () => valorFinal.innerText = Number((valor1 +(valor1 * valor2)).toFixed(3)) + " px"
        atualizarCampo()
        toggle = false

    }
    console.log(checkboxToggle.checked)
}

checkboxToggle.addEventListener('click', reduzir)




// ---- MODAL ----

const sairModal = document.querySelector(".modal span")
const modalWrapper = document.querySelector(".modalWrapper")
const porque = document.querySelector(".criacao")
const areaSair = document.querySelector(".areaSair")


porque.addEventListener('click', ()=>{
    modalWrapper.style.display = "flex"
})

areaSair.addEventListener('click', ()=>{
    modalWrapper.style.display = "none"
})

sairModal.addEventListener('click', ()=>{
    modalWrapper.style.display = "none"
})
