import Navicon from "./Navicon";
import { useNavigate } from "react-router-dom";
import Navitems from "./Navitems";
import NavButton from "./NavButton";
import { useAuth } from "../../../contexts/AuthContext";

const navItems: Record<string, string> = {
  Features: "/features",
  "How it works": "/how-it-works",
  Pricing: "/pricing",
  Settings: "/settings",
};



const NavBar = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user} = useAuth();


  return (
    <div className="h-full sticky top-0  z-50 w-full bg-[#02030E] flex items-center py-2 px-4 border-b border-gray-800 gap-5">
      <div
        className="w-1/5 h-full cursor-pointer"
        onClick={() => navigate("/")}
      >
        <Navicon />
      </div>

       <div className="w-3/5 h-full">
       <Navitems navItems={navItems} />
       </div>

       <div className="w-1/5 h-full" >
        <NavButton isAuthenticated={isAuthenticated} avatarUrl={user?.avatarUrl}  />
        </div>


    </div>
  );
};

export default NavBar;
