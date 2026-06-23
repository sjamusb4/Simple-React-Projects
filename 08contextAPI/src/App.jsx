import Login from "./components/Login";
import Profile from "./components/Profile";
import UserContext from "./context/userContext";
import UserContextProvider from "./context/UserContextProvider";

function App() {
  return (
    <>
      <UserContextProvider>
        <div className="undeline text-5xl text-center font-bold m-5 p-5 border-2 bg-gray-600 ">
          Hello World!
        </div>
        <div className="flex items-center justify-center gap-5">
          <Login />
          <Profile />
        </div>
      </UserContextProvider>
    </>
  );
}

export default App;
