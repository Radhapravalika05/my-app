const nums=[10,20,30,40,50];
for(let i=0;i<nums.length;i++){
    nums[i] = nums[i+1];
}
nums.length = nums.length-1;
console.log(nums);