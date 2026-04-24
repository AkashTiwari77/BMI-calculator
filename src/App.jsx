import React, { useState } from "react";

function App() {
  const [Weight, SetWeight] = useState(0);
  const [Height, SetHeight] = useState(0);
  const [Bmi, SetBmi] = useState("");
  const [Message, SetMessage] = useState("");

  let calbmi =(e)=>{

    e.preventDefault()
     
    if (Weight === 0 || Height === 0)
       {
      alert("enter the valid weight and height ")
       }
    else {
       let Bmi= (Weight / (Height*Height)*703)
       SetBmi(Bmi.toFixed(1))

       if(Bmi<25){
        SetMessage("u are under weight")
       }
       else if (Bmi>=25 && Bmi < 30) {
        SetMessage("u are healthy weight")
       }
       else{
        SetMessage("u are overweight ")
       }
    } 

  }

  let reload = ()=>{
    window.location.reload()
  }


  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="p-8 rounded-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">BMI Calculator</h1>
        <form onSubmit={calbmi} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Weight (lbs)</label>
            <input
              type="number"
              value={Weight}
              placeholder="Enter Weight Value"
              onChange={(e) => SetWeight(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Height (in)</label>
            <input
              type="number"
              value={Height}
              placeholder="Enter Height Value"
              onChange={(event) => SetHeight(event.target.value)}
              className="mt-1 block w-full px-3 py-2 border rounded-md focus:outline-none"
            />
          </div>
          <div className="flex space-x-4">
            <button className="px-4 py-2 rounded-md focus:outline-none" type="submit">
              Submit
            </button>
            <button className="border px-4 py-2 rounded-md focus:outline-none" onClick={reload} type="button">
              Reload
            </button>
          </div>
          <div className="text-center">
            <h3 className="text-lg font-semibold">Your BMI is: {Bmi}</h3>
            <p>{Message}</p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
