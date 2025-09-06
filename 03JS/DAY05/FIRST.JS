let a=10;
let b=a;
console.log(a);

//primitive data type and no primitive data type
// primitive data typr -- > IMMUTABLE
// no n primitive data typr--MUTABLE
let obj1 = {
    id:20,
    naming :"rohit"
}

let obj2  = obj1;
console.log(obj1);
console.log(obj2);

obj2.id =30;
console.log(obj2);
console.log(obj1);
