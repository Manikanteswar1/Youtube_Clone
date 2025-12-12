import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { toggleMenu } from "../utils/appslice";
import { YOUTUBE_SEARCH_API } from "../utils/contants";

const Head = () => {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [suggestions, setSuggestions] = React.useState([]);
  const [showSuggestions, setShowSuggestions] = React.useState(false);

  useEffect(() => {
    fetchSuggestions();

    const timer = setInterval(() => {
      fetchSuggestions();
    }, 200);
    clearInterval(timer);
  }, [searchQuery]);

  const fetchSuggestions = async () => {
    const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
    const json = await data.json();
    setSuggestions(json[1]);
    console.log(json[1]);
  };

  const dispatch = useDispatch();
  const togglehandler = () => {
    dispatch(toggleMenu());
  };
  return (
    <div className="grid grid-flow-col p-2 shadow-lg h-16 items-center top-0 bg-white">
      <div className="flex col-span-1 h-8 justify-around">
        <img
          onClick={() => togglehandler()}
          className="h-8 cursor-pointer"
          alt="hamlogo"
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Hamburger_icon.svg/1200px-Hamburger_icon.svg.png"
        />
        <img
          className=""
          alt="ytlogo"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_9CWTwa_XKxleI3RkuyeJyuiHGU1vfM0hJRNotM2eatw1q_QiAbCPt2qmQR4ajWzZ2DU&usqp=CAU"
        />
      </div>

      <div className="flex col-span-10 justify-center h-11 relative">
        <div className="w-1/2">
          <input
            type="text"
            className="rounded-l-full border border-gray-400 w-full px-4 h-11"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setShowSuggestions(false)}
          />
          <button className="absolute right-[calc(25%+2rem)] top-0 bottom-0 px-3 bg-gray-200 rounded-r-full border border-gray-400">
            🔍
          </button>

          {showSuggestions && (
            <ul className="absolute bg-white w-1/2 mt-1 border border-gray-300 rounded shadow-lg z-50">
              {suggestions.map((s, index) => (
                <li
                  key={index}
                  className="p-2 hover:bg-gray-100 cursor-pointer text-sm text-gray-800 tracking-wide transition-colors duration-150"
                  onClick={() => setSearchQuery(s)}
                >
                  🔍 {s}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="flex col-span-1 h-8 justify-end mx-8">
        <img
          alt="user"
          src="https://t4.ftcdn.net/jpg/02/29/75/83/360_F_229758328_7x8jwCwjtBMmC6rgFzLFhZoEpLobB6L8.jpg"
        />
      </div>
    </div>
  );
};

export default Head;
