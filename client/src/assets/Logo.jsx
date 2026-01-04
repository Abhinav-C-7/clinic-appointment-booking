
import { useNavigate } from "react-router-dom";
const Logo = () => {
    const navigate = useNavigate();

  const handleClick = () => {
    navigate("/");
  };

  return (
    <button onClick={handleClick} className="text-3xl font-extrabold cursor-pointer">
      Skibiddi Clinic
    </button>
  );
};

export default Logo;