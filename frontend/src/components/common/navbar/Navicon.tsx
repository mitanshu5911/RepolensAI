import icon from "../../../assets/icon.png";

const Navicon = () => {
  return (
    <div className=" w-full h-full flex items-center justify-center gap-2">
      <div id="image" className="w-10 h-10">
        <img src={icon} alt="RepoLens Icon" className="w-full h-full" />
      </div>
      <div id="brandName" className="flex items-end">
        <span className="text-white text-3xl font-extrabold tracking-tight">
          RepoLens
        </span>

        <span className="ml-1 mb-1 text-lg font-bold bg-linear-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
          AI
        </span>
      </div>
    </div>
  );
};

export default Navicon;
