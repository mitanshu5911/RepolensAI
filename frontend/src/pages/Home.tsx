import image_background from "../assets/homepage_background.png";
import { FaGithub } from "react-icons/fa6";
import { TbSend2 } from "react-icons/tb";
import { VscCode } from "react-icons/vsc";

import { Network, ChartNoAxesCombined, BrainCircuit } from "lucide-react";
import { useState } from "react";

const features = [
  {
    title: "Architecture",
    description:
      "Understand your repository structure and how its components connect.",
    icon: Network,
  },
  {
    title: "Code Insights",
    description:
      "Discover patterns, dependencies, and important code details.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "AI Exploration",
    description:
      "Ask questions and explore your repository with intelligent AI.",
    icon: BrainCircuit,
  },
];

const Home = () => {
  const [githubUrl, setGithubUrl] = useState<string>("");

  return (
    <div
      className="flex flex-col h-full max-h-[87.5vh]  w-full items-center bg-[#010911] p-10"
      style={{
        backgroundImage: `url(${image_background})`,
        backgroundSize: "cover",
        backgroundPosition: "left",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className=" w-full h-16  flex items-center justify-center">
        <div className="rounded-2xl bg-linear-to-r from-cyan-200 via-blue-500 to-purple-300 p-[1.5px]">
          <div className="flex items-center gap-x-2 rounded-2xl bg-[#0A1020] px-8 py-1 text-white">
            <span className="flex items-center justify-center text-xl text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">
              <VscCode size={24} />
            </span>

            <span className="text-sm font-medium tracking-wide">
              Repository Intelligence Engine
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col text-6xl mt-2 font-bold leading-[1.05] tracking-tight">
        <div>
          <span className="text-white">Turn Any </span>
          <span className="bg-linear-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            Repository
          </span>
        </div>

        <div>
          <span className="text-white">Into </span>
          <span className="bg-linear-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            Understanding.
          </span>
        </div>
      </div>

      <div className="flex flex-col items-center pb-2 pt-4">
        <span className="text-gray-400 text-md">
          Paste a GitHub repository and explore its architecture,
        </span>
        <span className="text-gray-400 text-md">
          dependencies, structure, and code with AI-powered insights.
        </span>
      </div>

      <div className="w-full p-3 flex justify-center items-center">
        <div className="rounded-2xl w-1/2 h-14 bg-linear-to-r from-cyan-200 via-blue-500 to-purple-300 p-[1.5px]">
          <div className="rounded-2xl bg-[#0A1020] h-full flex overflow-hidden">
            <div className="h-full w-1/7 flex justify-center items-center">
              <div
                className="
          text-cyan-300
          transition-all
          duration-300
        "
              >
                <FaGithub size={36} />
              </div>
            </div>

            {/* Input */}
            <div className="w-5/7 h-full flex justify-center items-center px-3">
              <div className="relative w-full h-10 flex items-center group">
                <input
                  type="text"
                  placeholder="https://github.com/xyz"
                  className="
            w-full
            h-full
            bg-transparent
            outline-none
            border-none

            text-lg
            font-medium

            bg-linear-to-r
            from-cyan-200
            via-blue-400
            to-purple-400
            bg-clip-text
            text-transparent

            placeholder:text-gray-500
            placeholder:opacity-90

            caret-cyan-300

            transition-all
            duration-300

            focus:drop-shadow-[0_0_6px_rgba(34,211,238,0.25)]
          "
                />

                {/* Focus line */}
                <div
                  className="
            absolute
            bottom-0
            left-0
            w-full
            h-[2px]

            bg-linear-to-r
            from-cyan-300
            via-blue-500
            to-purple-400

            rounded-full

            origin-left
            scale-x-0
            opacity-0

            transition-all
            duration-300
            ease-out

            group-focus-within:scale-x-100
            group-focus-within:opacity-100
          "
                />
              </div>
            </div>

            <div className="w-1/7 h-full flex justify-center items-center">
              <button
                className="
          h-10
          w-14

          bg-purple-300
          rounded-xl

          text-[#0A1020]

          flex
          justify-center
          items-center

          cursor-pointer

          transition-all
          duration-300

          hover:scale-105
          hover:shadow-[0_0_15px_rgba(139,92,246,0.65)]

          active:scale-95
        "
              >
                <TbSend2
                  size={24}
                  className="
            transition-transform
            duration-300
            group-hover:translate-x-1
          "
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className=" w-full mt-4">
      <div className="w-full">
  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
    {features.map((feature, index) => {
      const Icon = feature.icon;

      const theme = [
        {
          border: "border-cyan-400/20",
          icon: "text-cyan-400",
          glow: "shadow-[0_0_30px_rgba(34,211,238,0.05)]",
          line: "from-transparent via-cyan-400 to-transparent",
        },
        {
          border: "border-blue-500/20",
          icon: "text-blue-400",
          glow: "shadow-[0_0_30px_rgba(59,130,246,0.05)]",
          line: "from-transparent via-blue-500 to-transparent",
        },
        {
          border: "border-purple-500/20",
          icon: "text-purple-400",
          glow: "shadow-[0_0_30px_rgba(168,85,247,0.05)]",
          line: "from-transparent via-purple-500 to-transparent",
        },
      ][index];

      return (
        <div
          key={feature.title}
          className={`
            relative
            h-28
            overflow-hidden
            rounded-xl
            border
            ${theme.border}
            bg-[#060A18]/60
            px-5
            py-4
            backdrop-blur-md
            ${theme.glow}
          `}
        >
          <div
            className={`
              absolute
              top-0
              left-8
              right-8
              h-px
              bg-linear-to-r
              ${theme.line}
            `}
          />

          <div className="flex items-center gap-3">
            <Icon
              className={`
                h-6
                w-6
                shrink-0
                ${theme.icon}
                stroke-[1.6]
              `}
            />

            <h3 className="text-base font-semibold tracking-wide text-white">
              {feature.title}
            </h3>
          </div>

          <p className="mt-3 max-w-md text-sm leading-5 text-slate-400">
            {feature.description}
          </p>

          <div
            className={`
              absolute
              -bottom-8
              left-1/2
              h-12
              w-32
              -translate-x-1/2
              rounded-full
              blur-2xl
              opacity-10
              ${theme.icon.replace("text-", "bg-")}
            `}
          />
        </div>
      );
    })}
  </div>
</div>
      </div>
    </div>
  );
};

export default Home;
