function calcularnumerodivisible(i){
    if (i % 7 ===  0){
        return true;
    }
    else {
        return false;
    }
}
for (let i=0; i<1000; i++)
    if (calcularnumerodivisible(i)){ // acuerdate del camelCase (calcularNumeroDivisible)
        console.log(i)
    } 
    else (
        "no es divisible" // te falta un console log aca
    )


// Generalmente cuando tienes una funcion tiene que ser representativa de lo que hace
// calcularNumeroDivisible no te esta diciendo nada, cuando realmente esta viendo si es divisible entre 7

// function esDivisiblePor7(i){
//     if (i % 7 ===  0){
//         return true;
//     }
//     else {
//         return false;
//     }
// }

// o bien algo mas reusable

// function esDivisiblePor(numero, divisor){
//     if (numero % divisor === 0){
//         return true;
//     }
//     else {
//         return false;
//     }
// }
