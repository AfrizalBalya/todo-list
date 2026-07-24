import { forwardRef, useState } from "react";
import {Eye, EyeOff} from "lucide-react";

const Input = forwardRef(({ type, placeholder, value, onChange }, ref) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="relative w-full">
      <input
        type={type === "password" && showPassword ? "text" : type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        ref={ref}
        className="bg-gray-200 w-full px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-purple-500"
      />
      {type === "password" && (
        <button
          type="button"
          onClick={togglePasswordVisibility}
          className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-xl select-none">

          {showPassword ? <Eye size={20}/> : <EyeOff size={20}/>}
          
        </button>
      )}
    </div>
  );
});

export default Input;
