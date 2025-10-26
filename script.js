// const BASE_URL = "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

// const dropdowns = document.querySelectorAll(".dropdown select");
// const btn = document.querySelector("form button");
// const fromCurr = document.querySelector(".from select");
// const toCurr = document.querySelector(".to select");
// const msg = document.querySelector(".msg");

// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newoption = document.createElement("option")
//         newoption.innerText=currcode;
//         newoption.value=currcode;
//         if(select.name==="from"&&currcode==="USD"){
//             newoption.selected="selected";
//         }
//         else if(select.name==="to"&&currcode==="INR"){
//             newoption.selected="selected";
//         }
//         select.append(newoption)
//     }
//     select.addEventListener('change', (evt) => {
//     updateFlag(evt.target)
// })

// }

// const updateExchangRate = async () => {
//     amount=document.querySelector(".amount input")
//     amountval=amount.value;
//     if(amountval===""||amountval<1){
//         amountval=1;
//         amount.value="1";
//     }
//     const URL = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@1.0.0/latest/currencies/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
//     https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json

//     let response = await fetch(URL);
//     let data = await response.json();
//     let rate =  data[toCurr.value.toLowerCase()];

//     let finalAmount=amountval*rate;
//     msg.innerText = `${amountval} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`
// }

// const updateFlag=(element)=>{
//     let currcode=element.value;
//     let countryCode=countryList[currcode];
//     let newsrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img=element.parentElement.querySelector("img");
//     img.src=newsrc;
// };

// btn.addEventListener("click",async(evt)=>{
//     evt.preventDefault();
//     updateExchangRate();
// })

// window.addEventListener("load",()=>{
//     updateExchangRate();
// })

const BASE_URL =
  "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

for (let select of dropdowns) {
  for (currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }
    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;
  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }
//   const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
  const URL = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCurr.value.toLowerCase()}.json`;
  let response = await fetch(URL);
  let data = await response.json();
  let fromCountry = fromCurr.value.toLowerCase();
  let toCountry = toCurr.value.toLowerCase();
  let amt = data[fromCountry][toCountry];

  let finalAmount = amtVal * amt;
  msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
};

const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load", () => {
  updateExchangeRate();
});