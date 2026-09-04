import image_background from "../assets/login_background.png";
import image_logo from "../assets/login_brand_icon.png";
import { IoCodeSlash } from "react-icons/io5";
import { VscGraph } from "react-icons/vsc";
import { IoChatboxEllipsesOutline } from "react-icons/io5";
import { FaGithub } from "react-icons/fa";
import { loginWithGithub } from "../services/authServices";
const Login = () => {

 const handleGithubLogin = () => {
    loginWithGithub();
 }

  return (
    <div
      className="flex h-full min-h-0 w-full items-center bg-[#010911]"
      style={{
        backgroundImage: `url(${image_background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        id="left"
        className="w-1/2 h-full flex flex-col items-center justify-center "
      >
        <div className="w-75 min-h-100">
          <div>
            <span className="text-white text-4xl font-semibold">
              Understand any
            </span>
            <br />
            <span className="text-white text-4xl font-semibold">codebase.</span>
            <br />
            <span className="text-4xl font-semibold bg-linear-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Instantly.
            </span>
          </div>

          <div className="text-gray-500 text-sm my-5">
            AI-powered insights, smart code analysis, and visual explanations
            for any repository.
          </div>

          <div className="flex flex-col gap-y-2 w-full">
            <div className="flex w-full min-h-18">
              <div className="w-1/4  h-full flex items-baseline justify-center">
                <div className=" flex h-16.75 w-16.5 items-center justify-center rounded-2xl border border-cyan-400/30 bg-[#0A1020] shadow-[0_0_25px_rgba(56,189,248,0.08)] transition-all  duration-300  hover:scale-105  hover:border-cyan-300/60  hover:shadow-[0_0_35px_rgba(56,189,248,0.18)] ">
                  <IoCodeSlash className="text-[28px] text-cyan-400" />
                </div>
              </div>
              <div className="w-3/4 h-full pl-2">
                <span className="text-white text-md font-semibold">
                  Smart Code Analysis
                </span>
                <br />
                <p className="text-gray-400 text-[13px] wrap-break-word">
                  Get deep insights into code structure, dependencies, and
                  patterns.
                </p>
              </div>
            </div>

            <div className="flex w-full min-h-18">
              <div className="w-1/4  h-full flex items-baseline justify-center">
                <div className=" flex h-16.75 w-16.5 items-center justify-center rounded-2xl border border-cyan-400/30 bg-[#0A1020] shadow-[0_0_25px_rgba(56,189,248,0.08)] transition-all  duration-300  hover:scale-105  hover:border-blue-300/60  hover:shadow-[0_0_35px_rgba(56,189,248,0.18)] ">
                  <VscGraph className="text-[28px] text-blue-400" />
                </div>
              </div>
              <div className="w-3/4 h-full pl-2">
                <span className="text-white text-md font-semibold">
                  Visualize Architecture
                </span>
                <br />
                <p className="text-gray-400 text-[13px] wrap-break-word">
                  Interactive diagrams and call graphs to see the big picture.
                </p>
              </div>
            </div>

            <div className="flex w-full min-h-18">
              <div className="w-1/4  h-full flex items-baseline justify-center">
                <div className=" flex h-16.75 w-16.5 items-center justify-center rounded-2xl border border-purple-400/30 bg-[#0A1020] shadow-[0_0_25px_rgba(56,189,248,0.08)] transition-all  duration-300  hover:scale-105  hover:border-blue-300/60  hover:shadow-[0_0_35px_rgba(56,189,248,0.18)] ">
                  <IoChatboxEllipsesOutline className="text-[28px] text-purple-400" />
                </div>
              </div>
              <div className="w-3/4 h-full pl-2">
                <span className="text-white text-md font-semibold">
                  AI-Powered Explanations
                </span>
                <br />
                <p className="text-gray-400 text-[13px] wrap-break-word">
                  Ask questions and get accurate, context-aware answers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      

      <div id="right" className="w-1/2 h-full flex items-center justify-center">
        <div
          className=" w-80 h-100 rounded-2xl border border-cyan-400/25  backdrop-blur-sm shadow-[0_0_45px_rgba(56,189,248,0.15)] transition-all duration-300"
        >
          <div className="mt-10 flex justify-center">
            <div  className=" h-20 w-20 rounded-full border border-cyan-400/40 bg-[#050913]  flex items-center justify-center shadow-[0_0_30px_rgba(56,189,248,0.18)]  ">
              <img
                src={image_logo}
                alt="RepoLens"
                className="h-14 w-14 object-contain"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-col items-center">
            <h2 className="text-white text-2xl font-bold tracking-tight">
              Welcome back
            </h2>

            <p className="mt-1 text-center text-sm  text-slate-400 px">
              Sign in to your GitHub  to continue.
            </p>
          </div>

          <div className="flex items-center gap-3 mt-7 px-8">
            <div className="h-px flex-1 bg-slate-700"></div>

            <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></div>

            <div className="h-px flex-1 bg-slate-700"></div>
          </div>

          <div className="mt-5 px-8">
            <button
              onClick={handleGithubLogin}
            //   disabled={redirecting}
              className=" w-full h-12  rounded-xl bg-white flex items-center justify-center gap-3 text-black  font-semibold  text-base  transition-all duration-300  cursor-pointer hover:shadow-[0_10px_25px_rgba(255,255,255,0.25)]  active:scale-[0.98] ">
              <FaGithub  size={24}  className="transition-transform duration-300 group-hover:rotate-6"/>
              {/* {redirecting ? "Redirecting..." : "Continue with GitHub"} */}
                Continue with GitHub
            </button>
          </div>

          <div className="mt-4 flex justify-center">
            <p className="text-xs text-slate-500 text-center px-12 leading-5">
              Secure authentication powered by
              <span className="text-cyan-400 font-medium"> GitHub OAuth</span>.
              <br />
              We never store your GitHub password.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
