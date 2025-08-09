import { Element} from "react-scroll";
import Button from "../components/Button.tsx";
import {useEffect, useRef,useState} from "react";
import Typed from "typed.js";
import {FaGithub, FaWhatsapp, FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import ButtonH from "../components/ButtonH.tsx";
import CountUp from 'react-countup';
import { plans } from "../constrants/index.tsx";
import {Marker} from "../components/Marker.tsx";


const Hero = () => {
    const el = useRef(null);
    const [monthly, setMonthly] = useState(false);

    // Changing this value forces <CountUp> to restart
    const [loopKey, setLoopKey] = useState(0);

    // Whenever the billing cycle flips, restart immediately
    useEffect(() => {
        setLoopKey(k => k + 1);
    }, [monthly]);


    useEffect(() => {
        const typed = new Typed(el.current, {
            strings: ["Software Engineer", "Web Developer", "Cloud Developer","Freelancer"],
            typeSpeed: 150,
            backSpeed: 150,
            loop: true,
        });

        return () => {
            typed.destroy(); // Clean up on unmount
        };
    }, []);


    // @ts-ignore
    return (
        <section className="relative pt-40 pb-10">
            <Element name="hero">
                <div className="container">
                    <div className="grid  grid-cols-2 max-lg:flex-col gap-0">
                        <div  className="relative  max-lg:top-140 w-150">
                            <div className="caption small-2 uppercase text-p1 font-bold">
                                Hello , Hi , You've Just
                            </div>
                            <h1 className="mb-6 h1 text-p4 text-[35px] font-bold
                            max-lg:mb-7 max-lg:h2 max-md:mb-4 max-md:text-5xl max-md:leading-12">
                                Meet Mncedcy R ,To You  I'm a
                                <br/>
                                <span className="auto-type text-blue-500 font-bold inline-block" ref={el}
                                />
                            </h1>
                            <p className="max-w-440 leading-relaxed  mb-6 body-1 text-p4 text-[16px] max-md:mb-10">
                                🔥 Am a skilled web and software developer who turns complex ideas into sleek,
                                user-friendly applications. My passion is clean code and smart design,
                                hence I build  digital tools that work beautifully and perform flawlessly 🔥
                            </p>
                            <ul className="flex space-x-3  mb-8">
                                <ButtonH icon="/react.svg" alt="icon">React</ButtonH>
                                <ButtonH icon="/javax.svg" alt="icon">Java</ButtonH>
                                <ButtonH icon="/php.svg" alt="icon">PHP</ButtonH>
                                <ButtonH icon="/Pythonlogo.png" alt="icon">Python</ButtonH>
                            </ul>
                            <ul className="flex space-x-4 text-p1 ">

                                <Button icon="/downloady.svg">Download CV</Button>
                                <li>
                                    <a href="https://github.com/your-username"
                                       target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="GitHub"
                                        className="text-2xl hover:text-gray-400"
                                    >
                                        <FaGithub />
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://wa.me/+26876401948"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="WhatsApp"
                                        className="text-2xl hover:text-green-400"
                                    >
                                        <FaWhatsapp />
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://facebook.com/mncedcy-portfolio"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Facebook"
                                        className="text-2xl hover:text-blue-500"
                                    >
                                        <FaFacebook />
                                    </a>
                                </li>

                                <li>
                                    <a
                                        href="https://twitter.com/your-username"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="X"
                                        className="text-2xl hover:text-cyan-400"
                                    >
                                        <FaTwitter />
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://instagram.com/your-username"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Instagram"
                                        className="text-2xl hover:text-pink-500"
                                    >
                                        <FaInstagram />
                                    </a>
                                </li>
                            </ul>

                        </div>
                        <div className="hero-img max-lg:absolute max-lg:top-40 max-lg:left-20">
                            <div className="relative flex justify-center items-center overflow-hidden size-80
                                            rounded-full p-[6px] card ring-[1px]
                                              shadow-[0_0_25px_5px_rgba(0,191,255,0.9)]">
                                <div className="absolute inset-0 flex justify-center items-center z-2 hidden">
                                    <div className="orbit orbit-one"/>
                                    <div className="orbit orbit-two"/>
                                    <div className="orbit orbit-three"/>
                                </div>
                                <img src="/mnceX.JPG" alt="hero"
                                     className="z-[1] w-full h-full rounded-full object-cover
                                     shadow-[0_15px_30px_-5px_rgba(151,65,252,0.2)]"/>
                            </div>
                        </div>
                    </div>
                    <div className="relative w-full mt-25">
                        <div className="relative grid grid-cols-4   w-full py-7 pl-20 rounded-xl bg-s2 backdrop-blur-[2px]
                         shadow-[0_0_15px_2px_rgba(0,191,255,0.9)] ">
                            {plans.map((plan) => (
                                <>
                                    <div className="flex flex-col items-start text-white  font-bold font-stretch-condensed font-mono ">
                                        <div  className="text-3xl">
                                            <CountUp
                                                key={`${monthly}-${loopKey}`}
                                                start={plan.initialValue}
                                                end={monthly ? plan.initialValue : plan.yearsOfExpirience}
                                                duration={10}
                                                preserveValue
                                                onEnd={() => {
                                                    // Pause 5 seconds at the final value, then bump loopKey
                                                    setTimeout(() => {
                                                        setLoopKey(k => k + 1);
                                                    }, 5000);
                                                }}
                                                className="text-3xl mr-1"
                                            />
                                            +
                                        </div>
                                        <div className="mt-2 text-center uppercase">{plan.expirinceTitle}</div>
                                    </div>
                                    <div className="flex flex-col items-start text-white  font-bold font-mono ">
                                        <div  className="text-3xl">
                                        <CountUp
                                            key={`${monthly}-${loopKey}`}
                                            start={plan.initialValue}
                                            end={monthly ? plan.initialValue : plan.completedProjects}
                                            duration={10}
                                            preserveValue
                                            onEnd={() => {
                                                // Pause 5 seconds at the final value, then bump loopKey
                                                setTimeout(() => {
                                                    setLoopKey(k => k + 1);
                                                }, 5000);
                                            }}
                                            className="mr-1 text-3xl"
                                        />+
                                        </div>
                                        <div className="mt-2 uppercase text-center">{plan.projectsTitle}</div>
                                    </div>
                                    <div className="flex flex-col items-start text-white  font-bold font-mono ">
                                        <div  className="text-3xl">
                                        <CountUp
                                            key={`${monthly}-${loopKey}`}
                                            start={plan.initialValue}
                                            end={monthly ? plan.initialValue: plan.awardedCertificate}
                                            duration={10}
                                            preserveValue
                                            useEasing={false}
                                            onEnd={() => {
                                                // Pause 5 seconds at the final value, then bump loopKey
                                                setTimeout(() => {
                                                    setLoopKey(k => k + 1);
                                                }, 5000);
                                            }}
                                            className="mr-1 text-3xl"
                                        />
                                            +
                                        </div>

                                        <div className="mt-2">
                                            {plan.awardsTitle}

                                        </div>
                                    </div>
                                    <div className="flex flex-col items-start text-white  font-bold font-mono ">
                                        <div  className="text-3xl">
                                        <CountUp
                                            key={`${monthly}-${loopKey}`}
                                            start={plan.initialValue}
                                            end={monthly ? plan.initialValue : plan.clients}
                                            duration={10}
                                            preserveValue
                                            onEnd={() => {
                                                // Pause 5 seconds at the final value, then bump loopKey
                                                setTimeout(() => {
                                                    setLoopKey(k => k + 1);
                                                }, 5000);
                                            }}
                                            className="mr-1 text-3xl"
                                        />
                                            +
                                        </div>

                                        <div className="mt-2">
                                            {plan.clientTitle}

                                        </div>
                                    </div>
                                </>
                                ))}
                        </div>
                    </div>
                </div>
            </Element>
        </section>
    );
};

export default Hero;