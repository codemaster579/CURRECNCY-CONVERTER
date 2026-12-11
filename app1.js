
const BASE_URL = "https://api.frankfurter.dev/v2/rate";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");

const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");

const msg = document.querySelector(".msg");


// ADD CURRENCIES TO DROPDOWNS

for (let currCode in countryList) {
  let option1 = document.createElement("option");
  option1.innerText = currCode;
  option1.value = currCode;

  let option2 = document.createElement("option");
  option2.innerText = currCode;
  option2.value = currCode;

  fromCurr.append(option1);
  toCurr.append(option2);
}

// Default currencies
fromCurr.value = "USD";
toCurr.value = "INR";


// UPDATE FLAG

const updateFlag = (element) => {
  const currCode = element.value;
  const countryCode = countryList[currCode];

  const img = element.parentElement.querySelector("img");

  if (countryCode && img) {
    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
  }
};


// DROPDOWN CHANGE

dropdowns.forEach((select) => {
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
});
 

// EXCHANGE RATE

const updateExchangeRate = async () => {
  const amount = document.querySelector(".amount input");

  let amtVal = Number(amount.value);

  if (isNaN(amtVal) || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }

  const from = fromCurr.value;
  const to = toCurr.value;

  // Same currency
  if (from === to) {
    msg.innerText = `${amtVal} ${from} = ${amtVal.toFixed(2)} ${to}`;
    return;
  }

  const URL = `${BASE_URL}/${from}/${to}`;

  try {
    const response = await fetch(URL);

    if (!response.ok) {
      throw new Error("API Error");
    }

    const data = await response.json();

    const rate = data.rate;
    const finalAmount = amtVal * rate;

    msg.innerText =
      `${amtVal} ${from} = ${finalAmount.toFixed(2)} ${to}`;

  } 
  catch (error) {
  console.error(error);
  msg.innerText = "Unable to get exchange rate.";
  }
};


// BUTTON

btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});


// INITIAL FLAG
updateFlag(fromCurr);
updateFlag(toCurr);

// INITIAL EXCHANGE RATE
updateExchangeRate();