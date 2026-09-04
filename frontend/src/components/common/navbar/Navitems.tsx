import { NavLink } from "react-router-dom";

type NavitemsProps = {
  navItems: Record<string, string>;
};

const Navitems = ({ navItems }: NavitemsProps) => {
  return (
    <nav className="flex h-full w-full items-center justify-center px-2">
      <div className="flex h-full w-full items-center justify-center gap-8">
        {Object.entries(navItems).map(([label, path]) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              [
                
                "relative flex h-full items-center justify-center px-1 text-md font-semibold tracking-wide transition-colors duration-200",
                "after:absolute after:bottom-2 after:left-1/2 after:h-px after:w-full after:-translate-x-1/2 after:scale-x-0 after:bg-linear-to-r after:from-cyan-400 after:via-blue-500 after:to-purple-500 after:transition-transform after:duration-300 after:ease-out",
                "hover:bg-linear-to-r hover:from-cyan-400 hover:via-blue-500 hover:to-purple-500 hover:bg-clip-text hover:text-transparent hover:after:scale-x-100 focus-visible:outline-none focus-visible:bg-linear-to-r focus-visible:from-cyan-400 focus-visible:via-blue-500 focus-visible:to-purple-500 focus-visible:bg-clip-text focus-visible:text-transparent focus-visible:after:scale-x-100",
                isActive
                  ? "bg-linear-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent after:scale-x-100"
                  : "text-white/90",
              ].join(" ")
            }
          >
            <span className="relative z-10">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default Navitems;
