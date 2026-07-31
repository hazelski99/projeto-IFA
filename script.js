// TalkBack usando voz do navegador

function falar(texto){

const voz = new SpeechSynthesisUtterance(texto);

voz.lang="pt-BR";

speechSynthesis.cancel();

speechSynthesis.speak(voz);

}

window.onload=function(){

falar("Bem vindo ao Vision Care. Utilize os botões para alterar o modo de visualização.");

}

// Início

function inicio(){

document.body.className="";

falar("Página inicial");

}

// Miopia

function ativarMiopia(){

document.body.className="miopia";

falar("Modo para pessoas com miopia ativado.");

}

// Astigmatismo

function ativarAstigmatismo(){

document.body.className="astigmatismo";

falar("Modo para pessoas com astigmatismo ativado.");

}

// Pessoa Cega

function ativarCego(){

document.body.className="cego";

falar("Modo para pessoas cegas ativado.");

}

// Claro

function modoClaro(){

document.body.classList.remove("dark");

falar("Modo claro.");

}

// Escuro

function modoEscuro(){

document.body.classList.add("dark");

falar("Modo escuro.");

}

// Minimizar

function minimizar(){

alert("Para minimizar utilize o botão da janela do navegador.");

falar("Função minimizar.");

}

// Sair

function sair(){

falar("Saindo do site.");

setTimeout(function(){

window.close();

},1500);

}

// Fala quando clicar em qualquer botão

document.addEventListener("click",function(e){

if(e.target.tagName==="BUTTON"){

falar(e.target.innerText);

}

});