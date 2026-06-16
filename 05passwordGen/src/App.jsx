import { useRef } from "react";
import { useEffect, useState } from "react";
import { useCallback } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [isNumber, setIsNumber] = useState(false);
  const [isSplChar, setIsSplChar] = useState(false);
  const [password, setPassword] = useState("");

  //useRef Hook

  const passwordRef = useRef(null); // used to store a reference to the password input element

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"; //input data

    if (isNumber) str += "0123456789";
    if (isSplChar) str += "!@#$%^&*()_+=[]{}|;:,.<>?";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length); // random character from the string from the input data
      // console.log(char);// output the random number 0 to 25 for the uppercase letters,
      // 26 to 51 for the lowercase letters, 52 to 61 for the numbers
      // and 62 to 93 for the special characters
      pass += str.charAt(char); // add the character to the password
    }
    setPassword(pass);
  }, [length, isNumber, isSplChar]); // dependency array for optmization, only recreate fn these changes

  //passwordGenerator(); // we can't call it will cause infinite loop
  //we use useEffect hook to call

  useEffect(() => {
    console.log("changed");
    passwordGenerator();
  }, [isNumber, isSplChar, length]); // dependency array for re-render component when these changes
  // passwordGenerator is a dependency because it uses the state variables length, isNumber and isSplChar

  function handelCopyPassword() {
    passwordRef.current?.select(); // select the text in the input element
    //passwordRef.current?.setSelectionRange(0, 5); // select index 0 to 5
    navigator.clipboard.writeText(password);
  }

  return (
    <div className="min-h-screen bg-blue-300 flex flex-col items-center justify-center">
      <h1 className="font-bold text-2xl">Password Generator</h1>
      <div className="w-full max-w-md mx-auto shadow-md rounded-xl px-4 my-8 py-4 text-orange-500 bg-gray-800">
        <div className="flex shadow rounded-lg  overflow-hidden mb-4 gap-1">
          <input
            type="text"
            id="password"
            placeholder="Password"
            className="rounded-xl outline-none w-full px-4 py-2 mt-2 text-black bg-gray-400"
            value={password}
            ref={passwordRef} // assign the reference to the input element
            readOnly
          />
          <button
            onClick={handelCopyPassword}
            className="rounded-xl bg-blue-500 text-white py-2 px-4 mt-2 hover:bg-blue-600 transition duration-300"
          >
            Copy
          </button>
        </div>
        <div className="flex items-center mb-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              className="form-checkbox h-5 w-5 text-orange-500"
              defaultChecked={isNumber}
              onChange={(e) => setIsNumber((prev) => !prev)} // toggle the isNumber state when the checkbox is clicked
            />
            <span className="ml-2 text-gray-300">Include Numbers</span>
          </label>
        </div>
        <div className="flex items-center mb-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              className="form-checkbox h-5 w-5 text-orange-500"
              defaultChecked={isSplChar}
              onChange={(e) => setIsSplChar((prev) => !prev)} // toggle the isSplChar state when the checkbox is clicked
            />
            <span className="ml-2 text-gray-300">
              Include Special Characters
            </span>
          </label>
        </div>
        <div className="flex items-center mb-4 gap-4 align-center">
          <label className="mr-2 text-gray-300">Password Length:</label>
          <input
            className="cursor-pointer"
            type="range"
            min="6"
            max="20"
            value={length}
            onChange={(e) => setLength(e.target.value)}
          />
          <input
            type="number"
            className="w-16 px-2 py-1 text-white bg-gray-800 border border-gray-600 rounded"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            min="6"
            max="20"
          />
        </div>
        <button
          onClick={passwordGenerator}
          className="cursor-pointer w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition duration-300"
        >
          Generate Password
        </button>
      </div>
    </div>
  );
}

export default App;
