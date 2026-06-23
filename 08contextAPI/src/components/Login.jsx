import { useContext, useState } from "react";
import UserContext from "../context/userContext";

const Login = () => {
  const [username, setUsername] = useState(null);
  const [password, setPassword] = useState(null);

  const { user, setUser } = useContext(UserContext);

  const handleLogin = (e) => {
    e.preventDefault();
    setUser({ username, password });

    setUsername("");
    setPassword("");
  };

  return (
    <div className="flex flex-col gap-5 border-2 p-5 rounded-2xl">
      <h2 className="text-center font-bold text-3xl">Login</h2>
      <form className="flex flex-col gap-5" onSubmit={handleLogin}>
        <input
          required
          value={username}
          className="outline rounded-2xl p-2"
          placeholder="username"
          type="text"
          name="usernmae"
          id="username"
          onChange={(e) => {
            setUsername(e.target.value);
          }}
        />
        <input
          required
          value={password}
          className="outline rounded-2xl p-2"
          placeholder="password"
          type="password"
          name="password"
          id="password"
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />
        <button
          type="submit"
          className="text-xl bg-blue-700 p-4 rounded-2xl text-white hover:bg-blue-800 cursor-pointer"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
