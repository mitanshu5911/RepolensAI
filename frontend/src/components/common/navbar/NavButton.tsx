import { FaGithub } from 'react-icons/fa6'

import { useNavigate } from 'react-router-dom';

interface NavButtonType{
  isAuthenticated: boolean;
  avatarUrl?: string | null;
}

const NavButton = ({isAuthenticated, avatarUrl}: NavButtonType) => {
    const navigate = useNavigate();
  return (
    <div className="flex h-full w-full items-center justify-end">
        {isAuthenticated ? (
            <div className=" w-14 h-14 rounded-full bg-white cursor-pointer"
                style={{ backgroundImage: `url(${avatarUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}   
            >
               
            </div>
        ):(
          <button type="button" 
          onClick= {() => navigate("/login")}
          aria-label="Sign in with GitHub"
          className="group flex h-11 cursor-pointer items-center gap-2 rounded-full border border-white bg-white py-1 pl-4 pr-1 text-sm font-bold text-slate-950 shadow-[0_6px_20px_rgba(255,255,255,0.08)] transition-all duration-300  hover:border-cyan-200 hover:bg-cyan-50 hover:scale-105 hover:shadow-[0_10px_25px_rgba(34,211,238,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 active:translate-y-0"
          >
             <span className="transition-colors duration-300 group-hover:text-blue-700">
            Sign in with GitHub
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-950 text-base text-white transition-all duration-300 group-hover:rotate-6 group-hover:bg-linear-to-r group-hover:from-cyan-400 group-hover:via-blue-500 group-hover:to-purple-500">
            <FaGithub />
          </span>
        
          </button>
        )}
    </div>
  )
}

export default NavButton