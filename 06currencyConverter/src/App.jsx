import { useState } from "react";
import InputBox from "./components/InputBox";
import { useCurrencyInfo } from "./hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState(""); // from amount
  const [fromValue, setFromValue] = useState("usd"); // from currency
  const [toValue, setToValue] = useState("inr"); // to currency
  const [convertedAmount, setConvertedAmount] = useState(""); // to amount

  const currencyInfo = useCurrencyInfo(fromValue); // get slected currency info => all pair prices
  const options = Object.keys(currencyInfo); // filtering onlkr keys to show user

  const swap = () => {
    setFromValue(toValue);
    setToValue(fromValue);

    const tempAmount = amount;
    setAmount(convertedAmount);
    setConvertedAmount(tempAmount);
  };

  const convert = () => {
    if (currencyInfo && currencyInfo[toValue])
      setConvertedAmount(amount * currencyInfo[toValue]);
  };

  return (
    <div className="bg-gray-700 w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat">
      <div className="w-full">
        <h1 className="text-5xl font-bold text-center mb-10 font-serif text-gray-300">
          Currency Converter
        </h1>
        <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <div className="w-full mb-1">
              <InputBox
                label="From"
                amount={amount} // from amount
                currencyOptions={options} // all pairs
                onAmountChange={(amount) => setAmount(amount)}
                onCurrencyChange={(currency) => setFromValue(currency)}
                selectCurrency={fromValue}
              />
            </div>
            <div className="relative w-full h-0.5">
              <svg
                onClick={swap}
                className="p-5 absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5 hover:bg-blue-500"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="50"
                height="40"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 20V7m0 13-4-4m4 4 4-4m4-12v13m0-13 4 4m-4-4-4 4"
                />
              </svg>

              {/* <img
                onClick={swap}
                className="p-5 absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5 hover:bg-blue-500"
                height={50}
                width={50}
                src="https://www.svgrepo.com/show/491149/swap-vertical.svg"
                alt=""
              /> */}
              {/* <button
                onClick={swap}
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
              >
                swap
              </button> */}
            </div>
            <div className="w-full mt-1 mb-4">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setToValue(currency)}
                selectCurrency={toValue}
                amountDisable={true}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg"
            >
              Convert {fromValue.toUpperCase()} to {toValue.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
