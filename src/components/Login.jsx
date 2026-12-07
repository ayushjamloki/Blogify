import React, { useState } from "react";

export default function Login() {
  const [status, setStatus] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(status ? "Logging in..." : "Registering...");
  };

  return (
    <div className="flex flex-col border w-[300px] gap-4 p-6 rounded-2xl items-center justify-center my-20 mx-auto shadow-2xl">
      <h1 className="text-center text-xl font-semibold text-blue-500">
        {status ? "Login" : "Register"}
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
        {!status && (
          <input
            type="text"
            placeholder="Username"
            className="border p-2 rounded-lg w-full pl-5"
          />
        )}
        <input
          type="email"
          placeholder="Email"
          className="border p-2 rounded-lg w-full pl-5"
        />
        <input
          type="password"
          placeholder=" Password"
          className="border p-2 rounded-lg w-full pl-5"
        />

        <button
          type="submit"
          className="bg-blue-500 py-2 rounded-lg hover:bg-blue-800 text-white text-md w-25 ml-18"
        >
          {status ? "Login" : "Register"}
        </button>

        <button
          type="button"
          className="text-center text-blue-600 text-sm hover:underline"
          onClick={() => setStatus(!status)}
        >
          {status ? "Want to register?" : "Already registered!"}
        </button>
      </form>
    </div>
  );
}
