export default function Palindrome(){
//     function palindrome(str){
//     let reversed = "";
//     debugger
//     for(let i=str.length-1;i>=0;i--){
//         reversed += str[i];

//     };
//     if(reversed===str){
//         return "palindrome";
//     }
//     else{
//         return "Not palindrome";
//     }
// }
// console.log(palindrome("radha"));
// let nums = [10,50,53,23,9,43];
// debugger
// let largest = nums[0];

// for (let i=1;i<nums.length;i++){
//     if (nums[i]>largest) {
//         largest = nums[i];
//     }
// }
// console.log(largest);
function pattern(num){
    debugger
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
    return(
        <>
        <h1>Palindrome page</h1>
        </>
    )
}