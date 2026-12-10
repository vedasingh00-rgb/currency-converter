const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

//   for (code in countryList){
//     console.log(code, countryList[code]);
//   }
  const dropdowns = document.querySelectorAll(".dropdown select");
  const btn = document.querySelector("button");
  const fromcurr = document.querySelector(".from select");
  const tocurr = document.querySelector(".to select");
  const mssg = document.querySelector(".mssg");

  for(let select of dropdowns){
  for (currcode in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = currcode;
        newOption.value = currcode;
        if (select.name === "from" && currcode==="USD"){
            newOption.selected="selected";
        } else if (select.name==="to" && currcode=="INR"){
            newOption.selected = "selected";
        }
        select.append(newOption);
  }
  select.addEventListener("change",(evt)=>{
    updateflag(evt.target);
  });
}

const updateflag = (element) => {
    let currencycode = element.value;
    console.log(currencycode);
    let countrycode = countryList[currencycode];
    let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newsrc;
};

btn.addEventListener("click",async (evt)=>{
    console.log(btn);
    evt.preventDefault();
    let amount = document.querySelector("input");
    let amtval = Number(amount.value);
    if (amtval === "" || Number(amtval)<0){
        amtval = 1;
        amount.value = "1";
    }
    // console.log(amtval);
    const URL = `${BASE_URL}/${fromcurr.value.toLowerCase()}.min.json`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()];
    let finalamt = amtval*rate;
    mssg.innerText = `${amtval} ${fromcurr.value} = ${finalamt} ${tocurr.value}`;
});