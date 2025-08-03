let userUrl= "https://api.freecurrencyapi.com/v1/latest?apikey=fca_live_cvWfSsgicCTOvKUwB89RJ56IxOvbzi1ESlyX4qgv&currencies=INR&base_currency=USD";
let selectc= document.querySelectorAll("select");
let message= document.querySelector("#msg");
selectc.forEach((select)=>{
    for(let country in countryList){
        let op= document.createElement("option");
        op.value= country;
        op.textContent= country;
        select.append(op);
        if(select.name=== "from" && op.value==="USD"){
            op.selected="selected";
        }
        else if(select.name=== "to" && op.value==="INR"){
            op.selected="selected";
        }
    }
    select.addEventListener("change",function(event){
        changee(event.target);
    })
})
let changee = (option)=>{
    let country= option.value;
    let imgg= option.parentElement.querySelector("img");
    imgg.src= `https://flagsapi.com/${countryList[country]}/flat/64.png`;
}
let button= document.querySelector("button");

button.addEventListener("click",async (evt)=>{
    evt.preventDefault();
    button.style.cssText = "background-color: rgb(18, 74, 74)";
    setTimeout(()=>{
        button.style.cssText = "background-color: rgb(27, 127, 127)";
    },200);
    let amount= document.querySelector("#amo").value;
    let selectForm1= selectc[0];
    let selectValue1= selectForm1.value;
    
    let selectForm2= selectc[1];
    let selectValue2= selectForm2.value;
    let userurl = `https://api.freecurrencyapi.com/v1/latest?apikey=fca_live_cvWfSsgicCTOvKUwB89RJ56IxOvbzi1ESlyX4qgv&currencies=${selectValue2}&base_currency=${selectValue1}`;
    let response= await fetch(userurl);
    let dat= await response.json();
    let rate= dat.data[selectValue2];
    let finala= amount*rate;
    message.textContent= `${amount}${selectValue1} = ${finala}${selectValue2}`;
})