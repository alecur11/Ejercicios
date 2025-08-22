function calcularnumerodivisible(i){
    if (i % 7 ===  0){
        return true;
    }
    else {
        return false;
    }
}
for (let i=0; i<1000; i++)
    if (calcularnumerodivisible(i)){
        console.log(i)
    } 
    else (
        "no es divisible"
    )