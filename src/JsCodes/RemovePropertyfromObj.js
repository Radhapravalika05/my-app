let user = {
    name:"Radha",
    age:21,
    course:"Javascript"
};
delete user.course;
console.log(user)


let obj = {
    name:"Radha",
    age:21,
    course:"Javascript"
};
delete obj["age"];
console.log(obj);


let obj1 = {
    name:"Radha",
    age:21,
    course:"Javascript"
};

let k = ["name"];
delete obj1[k];
console.log(obj1);