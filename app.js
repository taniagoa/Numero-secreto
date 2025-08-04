/*let titulo =  document.querySelector('h1');
titulo.innerHTML="juego del numero secreto";
let parrafo= document.querySelector('p');
parrafo.innerHTML="elije un numero del 1 al 10";
function intentoUsuario(){
    alert ('click desde el boton');
};*/
let listaNumerosorteado=[];
let valorMaximo=10;
let numeroSecreto=0;
console.log(numeroSecreto);
let contador=1;


function asignarElemento(elemento,texto){
    let elementoHTML= document.querySelector(elemento);
    elementoHTML.innerHTML=texto;
    return;
};


function condicionesIniciales(){
    asignarElemento('h1','juego del numero secreto');
    asignarElemento('p','indica un numero del 1 al'+valorMaximo);
    numeroSecreto=generarNumeroSecreto();
    contador=1;

};
function verificarIntento() {
    let numeroUsuario=parseInt(document.getElementById('valorUsuario').value);
   
   console.log(numeroUsuario);
   // console.log(typeof(numeroUsuario));
    if(numeroSecreto===numeroUsuario){
        asignarElemento('p','acertaste el numero en '+contador+''+(contador==1? 'intento':'veces'));
         document.getElementById('reiniciar').removeAttribute('disabled');
    } else{
        if(numeroSecreto<numeroUsuario){
            asignarElemento('p','el numero es menor');
        } else{
            asignarElemento('p','el numero es mayor');
        }
        limpiarCaja();
        contador++;
    };
    
    return;

    
};
function limpiarCaja(){
    return document.querySelector('#valorUsuario').value='';
};

function reiniciarJuego(){
    document.querySelector('#reiniciar').setAttribute('disabled','true');
    limpiarCaja();
    condicionesIniciales();
};

condicionesIniciales();



function generarNumeroSecreto() {
    let numeroGenerado=Math.floor(Math.random()*valorMaximo)+1;
    console.log(numeroGenerado);
    console.log(listaNumerosorteado);
    if(listaNumerosorteado.length==valorMaximo){
        asignarElemento('p','usate todos los numeros sorteables');

    } else{

    if (listaNumerosorteado.includes(numeroGenerado))
    {
       return generarNumeroSecreto();
    } else {
        listaNumerosorteado.push(numeroGenerado);
        return numeroGenerado;
        console.log(listaNumerosorteado);
       
    };
    };
};
/*
function saludo(){
    console.log('hola');
    return;
};
saludo();
function generarNumeroAleatorio(){
    return (Math.floor(Math.random()*10)+1);
}
console.log(generarNumeroAleatorio());
function sumatoria (valor1,valor2){
    return valor1+valor2;
};
function comparacion(a,b){
    if(a<b){
        return b;
    } else { return a;};
}
let suma1=parseInt(prompt('ingresa valor1'));
let suma2=parseInt(prompt('ingresa valo2'));
alert(sumatoria(suma1,suma2));
alert(comparacion(suma1,suma2));*/