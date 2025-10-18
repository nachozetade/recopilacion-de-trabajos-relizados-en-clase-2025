//1 creamos una variable para nombre y contraseña
let nombre;

//2 le pedimos al usuario que ingrese su nombre
nombre = prompt("¿Cual es tu nombre?")
let password;
//3 le pedimos al usuario que ingrese su contraseña
password = prompt("¿Cual es tu contraseña?")
//4 condicional - relacional 
if(10 > 5){//true o verdadero
    console.log ("10 es mayor que 5");
    console.log ("Verdadero");
}
//5 condicional falso
if(10 < 5){//false o falso
    console.log ("10 es menor que 5");
    console.log ("falso nunca se ejecutará");
}
//6 Condicional Logico
if(nombre == "Pepe" && password == "12345"){
alert("Acceso Concedido");
}

