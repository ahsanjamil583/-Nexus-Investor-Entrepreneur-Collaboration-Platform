import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ELogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function HandleLoginFormOnSubmit(e) {
    e.preventDefault();

    try {
      const response = await axios.post(`http://localhost:4013/users/entre-login`, {email, password,});
      sessionStorage.setItem("token", response.data.token);
      sessionStorage.setItem("user", JSON.stringify(response.data.user));
    //   console.log(response.data);
      navigate("/dashboard/entrepreneur");
    } catch (error) {
      console.log(error);
      if (error.response && error.response.data) {
        setError(error.response.data); 
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  }

  return (
    <div className="h-screen flex  justify-center items-center bg-white">
      <div className="w-96 h-96 shadow-xl shadow-gray-400 hover:shadow-2xl hover:shadow-gray-500 bg-gray-100  mx-auto rounded-xl">
        <form
          onSubmit={HandleLoginFormOnSubmit}
          className="h-full flex flex-col justify-center items-center"
        >
          <div>
            <h2 className="mt-[-40px] font-bold text-3xl">Entrepreneur Login</h2>
          </div>
          <div className=" text-center">
            <input
              className="w-72 mt-14 h-10 p-2 rounded text-white"
              type="email"
              placeholder="Email..."
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mt-8 text-center">
            <input
              className="w-72 h-10 p-2 rounded text-white"
              type="password"
              placeholder="Password..."
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error != "" ? (
            <p className="text-red-600 text-center">{error}</p>
          ) : null}
          <button className="bg-black text-white mt-5">Submit</button>
          <p className="mt-5 cursor-pointer">
            Here you can! <a onClick={() => navigate("/investor-login")}>ILogin</a>
          </p>
          <p className="mt-5 cursor-pointer">
            Here you can! <a onClick={() => navigate("/signup")}>Sign Up</a>
          </p>
        </form>
      </div>
    </div>
  );
}
