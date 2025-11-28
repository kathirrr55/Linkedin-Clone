
import React, {
  useState,
  useEffect,
  useContext,
  useReducer,
  useRef,
  useMemo,
  useCallback,
} from "react";
import profile from "../images/user-1.png";
// ---------------- Context Setup ---------------- //
const UserContext = React.createContext();


const userInitialState = {
  name: "Kathir Vel",
  title: "Full Stack Developer",
  followers: 1200,
  following: 340,
};

// ---------------- Reducer Setup ---------------- //
function userReducer(state, action) {
  switch (action.type) {
    case "FOLLOW":
       return { ...state, followers: state.followers + 1 }; 
      //   spread operater => useage This copies all properties from state, and overwrites only followers.
    case "UNFOLLOW":
      return { ...state, followers: state.followers - 1 };
    default:
      return state;
  }
}

const ProfileInner = () => {
  const [user, dispatch] = useReducer(userReducer, userInitialState);
  const [bio, setBio] = useState("Passionate about clean code and UI design.");
  const inputRef = useRef(null);
  const userContext = useContext(UserContext);

  useEffect(() => {
    document.title = `${user.name} - LinkedIn Clone`;
  }, [user.name]);

  const isPopular = useMemo(() => user.followers > 1000, [user.followers]);

  const handleFocus = useCallback(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div className="w-screen mx-auto mt-8 p-10 bg-white shadow-md rounded-md">
      <div className="flex items-center space-x-4">
        <img
          src={profile}
          alt="Profile"
          className="w-20 h-20 rounded-full"
        />
        <div>
          <h2 className="text-xl font-semibold">{user.name}</h2>
          <p className="text-sm text-gray-500">{user.title}</p>
          {isPopular && (
            <span className="text-green-500 text-xs font-bold">🌟 Popular</span>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="bio" className="text-sm font-medium">
          Bio:
        </label>
        <textarea
          ref={inputRef}
          id="bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className="mt-1 p-2 w-full border border-gray-300 rounded-md"
        />
        <button
          onClick={handleFocus}
          className="mt-2 bg-blue-600 text-blue-700 px-3 py-1 rounded"
        >
          Edit Bio
        </button>
      </div>

      <div className="mt-4 flex justify-between">
        <button
          onClick={() => dispatch({ type: "FOLLOW" })}
          className="bg-green-500 text-blue  border-black px-3 py-1 rounded"
        >
          Follow👥
        </button>
        <button
          onClick={() => dispatch({ type: "UNFOLLOW" })}
          className="bg-red-500 text-blue border-black px-3 py-1 rounded"
        >
          Unfollow
        </button>
      </div>

      <div className="mt-4 text-sm text-gray-700">
        <p>
          Followers: <span className="font-semibold">{user.followers}</span>
        </p>
        <p>
          Following: <span className="font-semibold">{user.following}</span>
        </p>
      </div>

      <div className="mt-4 text-xs text-gray-500">
        Context: Logged in as <strong>{userContext.username}</strong>
      </div>
    </div>
  );
};

const Profile = () => {
  const userContextValue = {
    username: "kathir_vel",
  };

  return (
    <UserContext.Provider value={userContextValue}>
      <ProfileInner />
    </UserContext.Provider>
  );
};

export default Profile;
