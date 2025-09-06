const button = document.querySelector('button');

button.addEventListener('click',()=>{

    const input1 = document.getElementById('height');
    const Number1=Number(input1.value);
    
    const input2 = document.getElementById('Weight');
    const Number2=Number(input2.value);

    //result

    const denominator= (Number1/100)* (Number1/100);
    const result= Number2/denominator;
    const re =document.getElementById('find');
    re.innerHTML = "BMI:"+result;
})