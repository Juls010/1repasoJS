// objeto global (window)


//1. crea una variable global llamada contador y usa setInterval() para aumentar su valor cada segundo

let contador = 0;

/*setInterval(() => {
    contador++;
    console.log(contador);
}, 1000);

//2. usa setTimeout() para mostrar una alerta alert() que diga 'tiempo terminado'

setTimeout(() =>{
    alert("tiempo terminado");
}, 3000);*/

// 3. crea un objeto Date con la fecha actual y muestra por consola:
// - año
// - mes (sumando 1 porque inicia en 0)
// - dia del mes
// usando los métodos correspondientes

let fecha = new Date();
let año = fecha.getFullYear();
let mes = fecha.getMonth() + 1; // sumamos 1 porque en js los meses van del 0 al 11
let dia = fecha.getDate();

console.log("año: ", año);
console.log("mes: ", mes);
console.log("dia: ", dia);
//console.log(fecha)

// 4. crea una fecha cualquiera y cambiale el año a 2030 usando setFullYear()

let mifecha = new Date("15 March 2025");
console.log("fecha original", mifecha);
mifecha.setFullYear(2030);
console.log("fecha modificada", mifecha);

// 5. convierte el numero 13.567 en un string con exactamente dos decimales utilizando toFixed()
let numero = 13.567;
let numeroConDecimales = numero.toFixed(2);
console.log("valor: ", numeroConDecimales);
console.log("tipo: ",typeof numeroConDecimales);


// 6. convierte el texto "123abc" en un numero entero usando Number.parseInt()
let texto = "123abc";
let numeroEntero = Number.parseInt(texto);
console.log(numeroEntero);
console.log(typeof numeroEntero);

//7. genera un numero aleatorio entre 1 y 10 usando math.random() y redondea el resultado el resultado hacia abajo con math.floor()
let numeroAleatorio = Math.floor(Math.random()* 10) + 1;
console.log(numeroAleatorio);

// 8. dado el array [5, 20, 3, 15], usa Math.max() para obtener el número mas grande.
let numeros = [5, 20, 3, 15];
let maximo = Math.max(...numeros);
console.log(maximo);

// 9. crea un objeto booleano con new Boolean(false) y verifica con un if si js
// lo considera verdadero o falso;

let miBoolean = new Boolean(false);
if(miBoolean) {
    console.log("Js lo considera true");
}else {
    console.log("js lo considera false");
}

console.log("valor de mi objeto boolean:" , miBoolean.valueOf());

// 10. convierte el siguiente objeto JSON usando JSON.stringify()

let persona = {nombre:"carlos", edad: 30};
let personaJSON = JSON.stringify(persona);
console.log(typeof personaJSON);
console.log(personaJSON);

// 11. convierte este JSON a un objeto JS usando JSON.parse()

let jsonString = "{\"producto\": \"ordenador\", \"precio\": 1500}";
let producto = JSON.parse(jsonString);
console.log("Objeto js: ", producto);
console.log(typeof producto);