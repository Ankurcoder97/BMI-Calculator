arr = [4, "ragahav" , 7.9, true,[4,7,4,8]]
brr = [3,7,3,8,0,2];
for(const ele of brr ){
    console.log(ele);
}

brr.forEach((element ,i ,brr) => {
    console.log(element,i);
});