"use client";

import axios from "axios";
import { useState } from "react";

export default function SignUp() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  return (
    <div className="flex flex-col gap-5 min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="text-2xl font-semibold">SignUp Page</div>

      <div className="flex flex-col gap-2">
        <label className="font-semibold text-lg">Username</label>
        <input
          className="bg-white p-1 rounded-sm text-black"
          onChange={(e) => {
            setUsername(e.target.value);
          }}
          type="text"
          placeholder="Username"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="font-semibold text-lg">Password</label>
        <input
          className="bg-white p-1 rounded-sm text-black"
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          type="password"
          placeholder="Password"
        />
      </div>

      <button
        className="font-semibold text-xl cursor-pointer"
        onClick={() => {
          axios
            .post("http://localhost:3000/api/v1/signup", {
              username,
              password,
            })
            .then((res) => {
              console.log(res.data);
              alert(res.data.message + " " + res.data.data.username);
            });
        }}
      >
        SignUp
      </button>
    </div>
  );
}
