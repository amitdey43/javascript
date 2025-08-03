let devide = document.querySelector("#devide");
let minus = document.querySelector("#minus");
let plus = document.querySelector("#plus");
let gun = document.querySelector("#gun");
let dot = document.querySelector("#dot");
let equal = document.querySelector("#equal");
let clear = document.querySelector("#clear");
let back = document.querySelector("#back");
let display = document.querySelector(".display");
let functions = document.querySelectorAll(".function");
let numbers= document.querySelectorAll(".number");
let button= document.querySelectorAll("button");
let audio= document.querySelector("#audio");
let result="";
let firstn="";
let operator='';
let displaynumber = (numberr)=>{
    if(numberr==="." && result.includes("."))
        return;
    result+= numberr;
    if(operator!==''){
        display.textContent= `${firstn}${operator}${result}`;
    }
    else{
        display.textContent= result;
    }
}
let calculate= ()=>{
    let sum;
    let first= parseFloat(firstn);
    let second= parseFloat(result);
    if(isNaN(first) || isNaN(second))
        return;
    switch (operator) {
        case '+':
            sum= first+second;
            break;
        case '-':
            sum= first-second;
            break;
        case '÷':
            sum= first/second;
            break;
        case '×':
            sum= first*second;
            break;
    
        default:
            return;
    }
    result=sum.toString();
    operator='';
    firstn='';
}
function khela(funn){
    if(result==='') return;
    if(operator !=='' && firstn!==''){
        calculate();
    }
    firstn= result;
    operator= funn;
    result='';
    displaynumber("");
}
numbers.forEach((button)=>{
    button.addEventListener("click",()=>{
        displaynumber(button.innerText);
    })
})
dot.addEventListener("click",()=>{
    displaynumber(".");
})
clear.addEventListener("click",()=>{
    display.innerText="0";
    result="";
    firstn="";
    operator="";
})
back.addEventListener("click",()=>{
    if(result){
        let stringArray = result.split(""); 
        stringArray.pop(); 
        result = stringArray.join("");
    }
    else{
        operator = "";
        result=firstn;
    }
    displaynumber("");
})
functions.forEach((fun)=>{
    fun.addEventListener("click",()=>{
        khela(fun.innerText);
    })
})
equal.addEventListener("click",()=>{
    calculate();
    displaynumber("");
})
button.forEach((but)=>{
    but.addEventListener("click",()=>{
        console.log("fuck");
        audio.play();
    })
})
