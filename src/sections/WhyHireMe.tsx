import NavLiink from "../components/NavLiink.tsx";
import {useState} from "react";

// Dummy icons (replace with actual image paths or imports)
const skillIcons = [
    { name: "React", src: "/react.svg" },
    { name: "Node.js", src: "/react.svg" },
    { name: "Tailwind", src: "/react.svg" },
    { name: "TypeScript", src: "/react.svg" }
];

const WhyHireMe = () => {
    const [activeTab, setActiveTab] = useState("experience");

    const contentMap = {
        experience: (
            <div className="space-y-4">
                <p className="max-w-440 leading-relaxed mb-6 body-1 text-p5 text-[16px] max-md:mb-10">
                    Not a man of many, hopefully my work and achievement can express the disciplined, self-driven and guy to go for/to me.
                </p>
                <div className="grid grid-cols-2 justify-between gap-4">
                    <div className=" p-4 rounded text-white bg-s2 shadow-lg">
                        <span className="text-p1 font-bold ">2022-225</span>
                        <h6 className="font-semibold text-[18px] mt-4 mb-11">Full Stack Developer</h6>
                        <div className="inline-flex items-center space-x-2 text-p5 font-bold">
                            <div  className="dot"/>
                            <span>FNB Academy Inc.</span>
                        </div>
                    </div>
                    <div className=" p-4 rounded text-white bg-s2 shadow-lg">
                        <span className="text-p1 font-bold ">2022-225</span>
                        <h6 className="font-semibold text-[18px] mt-4 mb-11">Full Stack Developer</h6>
                        <div className="inline-flex items-center space-x-2 text-p5 font-bold">
                            <div  className="dot"/>
                            <span>FNB Academy Inc.</span>
                        </div>
                    </div>
                    <div className=" p-4 rounded text-white bg-s2 shadow-lg">
                        <span className="text-p1 font-bold ">2022-225</span>
                        <h6 className="font-semibold text-[18px] mt-4 mb-11">Full Stack Developer</h6>
                        <div className="inline-flex items-center space-x-2 text-p5 font-bold">
                            <div  className="dot"/>
                            <span>FNB Academy Inc.</span>
                        </div>
                    </div>
                    <div className=" p-4 rounded text-white bg-s2 shadow-lg">
                        <span className="text-p1 font-bold ">2022-225</span>
                        <h6 className="font-semibold text-[18px] mt-4 mb-11">Full Stack Developer</h6>
                        <div className="inline-flex items-center space-x-2 text-p5 font-bold">
                            <div  className="dot"/>
                            <span>FNB Academy Inc.</span>
                        </div>
                    </div>
                </div>
            </div>
        ),

        education: (
            <div className="space-y-4">
                <p className="max-w-440 leading-relaxed mb-6 body-1 text-p5 text-[16px] max-md:mb-10">
                    Not a man of many, hopefully my work and achievement can express the disciplined, self-driven and guy to go for/to me.
                </p>
                <div className="grid grid-cols-2 justify-between gap-4">
                    <div className=" p-4 rounded text-white bg-s2 shadow-lg">
                        <span className="text-p1 font-bold ">2022-225</span>
                        <h6 className="font-semibold text-[18px] mt-4 mb-11">Full Stack Developer</h6>
                        <div className="inline-flex items-center space-x-2 text-p5 font-bold">
                            <div  className="dot"/>
                            <span>FNB Academy Inc.</span>
                        </div>
                    </div>
                    <div className=" p-4 rounded text-white bg-s2 shadow-lg">
                        <span className="text-p1 font-bold ">2022-225</span>
                        <h6 className="font-semibold text-[18px] mt-4 mb-11">Full Stack Developer</h6>
                        <div className="inline-flex items-center space-x-2 text-p5 font-bold">
                            <div  className="dot"/>
                            <span>FNB Academy Inc.</span>
                        </div>
                    </div>
                    <div className=" p-4 rounded text-white bg-s2 shadow-lg">
                        <span className="text-p1 font-bold ">2022-225</span>
                        <h6 className="font-semibold text-[18px] mt-4 mb-11">Full Stack Developer</h6>
                        <div className="inline-flex items-center space-x-2 text-p5 font-bold">
                            <div  className="dot"/>
                            <span>FNB Academy Inc.</span>
                        </div>
                    </div>
                </div>
            </div>
        ),

        skills: (
            <div>
                <p className="max-w-440 leading-relaxed mb-11 body-1 text-p5 text-[16px] max-md:mb-10">
                    Not a man of many, hopefully my work and achievement can express the disciplined, self-driven and guy to go for/to me.
                </p>
                <div className="flex flex-wrap gap-4">
                    {skillIcons.map((icon) => (
                        <div key={icon.name} className="flex flex-col items-center">
                            <img src={icon.src} alt={icon.name} className="w-30 h-30" />
                            <span className="text-sm mt-2">{icon.name}</span>
                        </div>
                    ))}
                </div>
            </div>

        ),

        about: (
            <div>
                <p className="max-w-440 leading-relaxed mb-11 body-1 text-p5 text-[16px] max-md:mb-10">
                    Not a man of many, hopefully my work and achievement can express the disciplined, self-driven and guy to go for/to me.
                </p>
                <ul className="list-disc pl-5 space-y-2 text-[16px] text-p5">
                    <li>Self-driven and highly disciplined</li>
                    <li>Passionate about clean code and design</li>
                    <li>Enjoys solving real-world problems</li>
                    <li>Collaborative and team-oriented</li>
                </ul>
            </div>

        )
    };

    return (
        <div className="grid grid-cols-2 gap-10">
            {/* Left Column */}
            <div className="flex flex-col justify-start items-start pr-25">
                <h2 className="text-2xl font-bold text-p5 pb-7">Why Hire Me?</h2>
                <p className="max-w-440 leading-relaxed mb-11 body-1 text-p5 text-[16px] max-md:mb-10">
                    Not a man of many, hopefully my work and achievement can express the disciplined, self-driven and guy to go for/to me.
                </p>
                <ul className=" flex flex-col text-[16px]">
                    {["experience", "education", "skills", "about"].map((tab) => (
                        <NavLiink
                            key={tab}
                            title={tab}
                            onClick={setActiveTab}
                            isActive={activeTab === tab}
                        />
                    ))}
                </ul>
            </div>

            {/* Right Column */}
            <div>
                <h2 className="text-2xl font-bold text-p5 pb-7 capitalize">{activeTab}</h2>
                {contentMap[activeTab]}
            </div>
        </div>
    );
};

export default WhyHireMe;