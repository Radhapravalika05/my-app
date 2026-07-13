

let nums = [10,50,53,23,9,43];
debugger
let largest = nums[0];

for (let i=1;i<nums.length;i++){
    if (nums[i]>largest) {
        largest = nums[i];
    }
}
console.log(largest);

