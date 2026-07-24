import React, { useState, useEffect, useRef, memo} from "react";
import Input from '../atoms/Input.jsx'
import Button from '../atoms/Button.jsx'

function FormLogin({ onLogin, onSwitch }) {

  const [userName, setuserName] = useState("");
  const [password, setPassword] = useState("");


  const inputuserNameRef = useRef(null);
  

  useEffect(() => {
    inputuserNameRef.current.focus();
  }, []);


  const hadleSubmit = (e) => {
    e.preventDefault();
    onLogin(userName, password);
  }

  return (
    <form onSubmit={hadleSubmit} className="flex flex-col space-y-4 bg-white p-8 rounded-2xl shadow-xl max-w-sm w-full">
    <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Login</h1>
      <Input
        type="text"
        ref={inputuserNameRef}
        placeholder="Masukkan userName anda"
        value={userName}
        onChange={(e) => setuserName(e.target.value)}
        ref={inputuserNameRef}
      />
      <Input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Masukkan Password anda"
      />
      <Button type="submit">Login</Button>

      <p onClick={onSwitch} className="text-center text-purple-600 cursor-pointer mt-4">
        Belum punya akun? Daftar di sini
      </p>
    </form>
  )
}

export default memo(FormLogin);
