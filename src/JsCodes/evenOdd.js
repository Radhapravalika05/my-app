let a = 12;
if (a%2===0){
    console.log("even");
}
else{
    console.log("odd");
}

function evenOdd(num){
    if (num%2===0){
        return "even"
    }
    return "odd"
}
console.log(evenOdd(9))