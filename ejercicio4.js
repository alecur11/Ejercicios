

for (i=-10000; i<10000; i++)
    {    
        let  numero = i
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
        else if  (i % 871 === 0) 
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