import { Link } from "react-router-dom";
import { useContext } from "react";
import { TypingContextData } from "../TypingContext";

const Right = () => {
  const GlobalData = useContext(TypingContextData);
  const openAboutSection = () => {
    GlobalData.setAboutSection(true);
  };

  return (
    <div className="flex items-center gap-3 text-gray-400">
      {/* <Link to="/about" >About</Link> */}
      <button className="text-xl" onClick={openAboutSection}>
        About
      </button>
    </div>
  );
};

export default Right;
