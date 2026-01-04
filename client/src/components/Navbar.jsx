import Logo from "../assets/Logo";
import Button from "./Button";

import { useNavigate } from "react-router-dom";


const Navbar = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full flex justify-between items-center p-12 h-24 bg-slate-50 shadow-md">
        
      <Logo />
      <Button onClick={() => navigate("/booking")} variant="primary" >Book An Appointment</Button>
    </div>
  );
};

export default Navbar;