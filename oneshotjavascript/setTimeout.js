// // print 1 to 10 but with the delay of 1 sec after each number gets printed

// function print(i){
//     console.log(i);
// }

// for(let i=1;i<=10;i++){
  
// }


// function hello(){
//     console.log("Hello");
// }

// function mello(){
//     console.log("mello");
// }
// setTimeout(hello,2*1000);

for(let i=30;i>=1;i--){
    setTimeout(function(){
        console.log(Math.random());
    },i*500);
}

