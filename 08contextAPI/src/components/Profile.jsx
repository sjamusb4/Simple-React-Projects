import { useContext } from "react";
import UserContext from "../context/userContext";

const Profile = () => {
  const { user } = useContext(UserContext);

  console.log(user);

  if (!user)
    return (
      <h2 className="text-red-800 font-extrabold text-2xl">Please Login!</h2>
    );

  return (
    <div className="flex flex-col gap-5 border-2 p-5 rounded-2xl h-70 w-70">
      <h2 className="text-center font-bold text-3xl">Profile</h2>
      <div className="mt-6">
        <h3>
          <span className="font-bold">UserName - </span>
          {user.username}
        </h3>
        <h3 className="mt-5">
          <span className="font-bold">Password - </span>
          {user.password}
        </h3>
      </div>
    </div>
  );
};

export default Profile;
