const BASE_URL="https://latest.currency-api.pages.dev/v1/currencies";

const dropdown=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");

for(let select of dropdown){
    for(Currcode in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=Currcode;
        newOption.value=Currcode;
        select.append(newOption);
        if(select.name==="from" && Currcode==="USD"){
            newOption.selected="selected"
        }
        else if(select.name==="to" && Currcode==="INR"){
            newOption.selected="selected"
        }
    }
    select.addEventListener("change",(event)=>{
        changeFlag(event.target);
    })
}

const changeFlag=(evnt)=>{
    let Currcode=evnt.value;
    let countryCode=countryList[Currcode];
    let newSource=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img=evnt.parentElement.querySelector("img");
    img.src=newSource;
}

btn.addEventListener("click",async(evnt)=>{
    evnt.preventDefault();
    updateCurr();
})
const updateCurr= async ()=>{
    let amount=document.querySelector(".amount input");
    let amntVal=amount.value;
    if(amntVal==="" || amntVal<1){
        amntVal=1;
        amount.value="1";
    }

    let newURL=`${BASE_URL}/${fromCurr.value.toLowerCase()}.json`
    let response= await fetch(newURL);
    let data =await response.json();
    let rate=data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

    let finalAmount=(amntVal*rate).toFixed(3);
    msg.innerText= `${amntVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
}
window.addEventListener("load",()=>{
    updateCurr();
})