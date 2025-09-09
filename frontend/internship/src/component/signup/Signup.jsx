import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSignupFormOnSubmit(e) {
    e.preventDefault();

    try {
        const response = await axios.post(`http://localhost:4013/users/signup`, {name, email, password});
        sessionStorage.setItem("token", response.data.token);
        sessionStorage.setItem("user", JSON.stringify(response.data.user));
        // console.log(response.data);
        navigate("/detail-page");
    } catch (error) {
        console.log(error);
    }
  }


  return (
    <div className="h-screen flex  justify-center items-center bg-white">
      <div className="w-96 h-96 shadow-xl shadow-gray-400 hover:shadow-2xl hover:shadow-gray-500 bg-gray-100  mx-auto rounded-xl">
        <form
          onSubmit={handleSignupFormOnSubmit}
          className="h-full flex flex-col justify-center items-center"
        >
          <div>
            <h1 className="text-center mt-[-29px] font-bold text-3xl">Sign Up</h1>
          </div>
          <div className="text-center ">
            <input
              className="w-72 h-10 p-2 rounded text-white mt-6"
              type="text"
              placeholder="Name..."
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="mt-5 text-center">
            <input
              className="w-72 h-10 p-2 rounded text-white"
              type="email"
              placeholder="Email..."
              required
             value={email}
             onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mt-5 text-center">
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
          <button className="text-white bg-black mt-5">Submit</button>
          <p className="mt-5 cursor-pointer">
            Here you can! <a onClick={() => navigate("/entre-login")}>ELogin</a>
          </p>
        </form>
      </div>
    </div>
  );
}


