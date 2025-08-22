

for (i=-10000; i<10000; i++)
    {    
        let  numero = i // esta variable no se usa
        if (i % 10 === 6){
            console.log(i)
        }
        else if (i % 10 === 4)
            {
                console.log("encontre uno que termina en 4,") 
                console.log(i)
        }
        else if (i % 10 === 8)
            {
                console.log("Caracas es la capital de Venezuela")
        }
        else if  (i % 871 === 0) // estos estan bien, pero puedes agruparlos con el or (||)
            {
                console.log("este numero es multiplo de 871")
                console.log(i)
        }
        else if (i % -871 === 0)
            {
                console.log("este numero es multiplo de -871")
                console.log(i)
        }
    
    }

// Esto no funciona, si algo termina en un numero no es lo mismo a ser divisible entre ese numero
// 17 no es divisible entre 7, pero termina en 7 por ejemplo.

for (i = -10000; i < 10000; i++) {
    const ultimoNumero = i.toString().slice(-1); // obtiene el último dígito del número
    // .toString() convierte i en un string (texto)
    // .slice(-1) obtiene el último carácter del string
    // i.toString().slice(-1) basicamente hace: i -> toString() -> slice(-1)
    // convierte i en un string y despues de ese string obtiene el último carácter

    if (ultimoNumero === "6") {
        console.log(i)
    } else if (ultimoNumero === "4") {
        console.log(`encontre uno que termina en 4, ${i}`) // te dejo dos maneras de resolver esto (1)
        console.log(i)
    } else if (ultimoNumero === "8") {
        console.log("Caracas es la capital de Venezuela")
    } else if (i % 871 === 0 || i % -871 === 0) {
        console.log("este numero es multiplo de 871,", i) // (2)
        console.log(i)
    }
}
