import { useState, useRef } from "react";
import Buttons  from "./Buttons";

export const Otp = ({ number }) => {
  const ref = useRef(Array(number).fill(0));
  const [disabled, setDisabled] = useState(true);

// Checking the ref and number valueoooooooooooooo
  console.log(ref);
  console.log(number);

  return (
    <div className="flex flex-col items-center gap-6"> 
      {/* OTP Boxes */}
      <div className="flex justify-center">
        {Array(number)
          .fill(0)
          .map((x, index) => (
            <SubOutBox
              referance={(e) => (ref.current[index] = e)}
              key={index}
              onDone={() => {
                if (index + 1 >= number) return;
                ref.current[index + 1].focus();
              }}
              onBack={() => {
                if (index === 0) return;
                ref.current[index - 1].focus();
              }}
            />
          ))}
      </div>

      {/* Verify Button */}
      <Buttons disabled={disabled} onClick={() => alert("OTP submitted!")}>
        Verify
      </Buttons>
    </div>
  );
};

function SubOutBox({ referance, onDone, onBack }) {
  const [inputBoxVal, setInputBoxVal] = useState("");

  return (
    <div>
      <input
        value={inputBoxVal}
        ref={referance}
        onChange={(e) => {
          const val = e.target.value;
          if (val === "") {
            onBack();
          } else if (/^[0-9]$/.test(val)) {
            setInputBoxVal(val);
            onDone();
          }
        }}
        type="text"
        maxLength={1}
        className="m-2 w-[40px] h-[50px] rounded-2xl bg-blue-500 outline-none p-4 text-white text-center"
      />
    </div>
  );
}
