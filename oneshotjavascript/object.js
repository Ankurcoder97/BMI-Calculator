 
 let x = {
    name:"Ankur",
    age : 24,
    percentage :92.5,
    isMarried: false
 }
//  console .log(x.age);


// for in loop
 for (const key in x) {
   if (Object.prototype.hasOwnProperty.call(x, key)) {

      console.log(key,x[key]);
   }
 }