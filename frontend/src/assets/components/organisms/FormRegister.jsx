import React, { useState, useEffect, useRef, memo } from "react";
import Input from "../atoms/Input.jsx";
import Button from "../atoms/Button.jsx";

function FormRegister({ onRegister, onSwitch }) {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const inputUserNameRef = useRef(null);

  // useEffect(() => {
  //   inputUserNameRef.current.focus();
  // });

  const hadleSubmit = (e) => {
    e.preventDefault();
    onRegister(userName, password, confirmPassword);
  };

  return (
    <form className="flex flex-col space-y-4 bg-white p-8 rounded-2xl shadow-xl max-w-sm w-full" onSubmit={hadleSubmit}>
        <h1 className="text-2xl text-center font-bold">Daftar</h1>
      <Input
        type="text"
        ref={inputUserNameRef}
        placeholder="Masukkan username anda"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
      />
      <Input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Masukkan password anda"
      />
      <Input
        type="password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        placeholder="Konfirmasi password anda"
      />
      <Button type="submit">Daftar</Button>
        <p onClick={onSwitch} className="text-center text-purple-600 cursor-pointer mt-4">Sudah punya akun? Login di sini</p>
    </form>
  );
}

export default memo(FormRegister);
