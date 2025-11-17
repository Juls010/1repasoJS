//escribe una funcion dividir(a,b) que lance una excepcion si b es 0.
//captura el error y muestra el mensaje 'no se puede dividir entre cero.'

function dividir (a, b){
    try {
        if( b === 0){
            throw new Error('No se puede dividir entre cero');
        }
        return a / b;
    } catch (error) {
        console.log(error.message);
    }
}

console.log(dividir(10,0));

