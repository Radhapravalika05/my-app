function pattern(num){
    for (let i=1;i<=num;i++){
        let shape = ""

        for (let j=1;j<=num-i;j++){
            shape += " "
        }
        for (let k=1;k<=(2*i-1);k++){
            shape+="*"
        }
    console.log(shape);

    }
}
pattern(5);
