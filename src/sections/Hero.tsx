import { Element} from "react-scroll";
import Button from "../components/Button.tsx";
import {useEffect, useRef,useState} from "react";
import Typed from "typed.js";
import {FaGithub, FaWhatsapp, FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import ButtonH from "../components/ButtonH.tsx";
import CountUp from 'react-countup';
import { plans } from "../constrants/index.tsx";
import React from 'react';
import { motion } from 'framer-motion';
import { slideIn } from "../utils/motion";

const Hero = () => {
    const el = useRef(null);
    const [monthly, setMonthly] = useState(false);

    const headingVariants = {
        hidden: { opacity: 0, y: -40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut",
            },
        },
    };

    // Changing this value forces <CountUp> to restart
    const [loopKey, setLoopKey] = useState(0);

    // Whenever the billing cycle flips, restart immediately
    useEffect(() => {
        setLoopKey(k => k + 1);
    }, [monthly]);

    const containerVariants = (staggerChildren) => {
        return {
            hidden: {opacity: 0},
            show: {
                opacity: 1,
                transition: {
                    staggerChildren: staggerChildren,
                    ease: 'easeInOut',
                },
            },
        }
    };


    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
        duration: 0.2,
        ease: 'easeInOut',
    };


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
        <section className="relative pt-35 pb-10">
            <Element name="hero">
                <motion.div
                    variants={containerVariants(0.3)}
                    initial="hidden"
                    animate="show"
                    className="container">
                    <div className="grid  grid-cols-2 max-lg:flex-col gap-0">
                        <motion.div
                            className="relative max-lg:top-140 w-150"
                        >
                            {/* Your content goes here */}
                            <motion.div
                                className="relative max-lg:top-140 w-150"
                            >
                                <motion.div variants={itemVariants} className="caption small-2 uppercase text-p1 font-bold letter-spacing-[10px]">
                                    Hello , Hi , You've Just
                                </motion.div>

                                <motion.h1 variants={itemVariants} className="mb-6 h1 text-p4 text-[35px] font-bold letter-spacing-[10px]">
                                    Meet Mncedcy R ,To You I'm a <br />
                                    <span className="auto-type text-blue-500 font-bold inline-block" ref={el} />
                                </motion.h1>

                                <motion.p variants={itemVariants} className="max-w-440 leading-relaxed mb-6 body-1 text-p4 text-[16px] ...">
                                    🔥 Am a skilled web and software developer who turns complex ideas into sleek,
                                            user-friendly applications. My passion is clean code and smart design,
                                           hence I build  digital tools that work beautifully and perform flawlessly 🔥
                                </motion.p>

                                <motion.ul variants={itemVariants} className="flex space-x-3 mb-8">
                                    <ButtonH icon="/react.svg">React</ButtonH>
                                    <ButtonH icon="/javax.svg">Java</ButtonH>
                                    <ButtonH icon="/php.svg">PHP</ButtonH>
                                    <ButtonH icon="/Pythonlogo.png">Python</ButtonH>
                                </motion.ul>

                                <motion.ul variants={itemVariants} className="flex space-x-4 text-p1">
                                    {/* Social Icons */}
                                    <ul className="flex space-x-4 text-p1 ">
                                                <Button icon="/downloady.svg">Download CV</Button>
                                                <li>
                                                    <a href="https://github.com/MncedcyR/mncedcy-portfolio.git"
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
                                                        href="https://wa.me/+26879219745"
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
                                                        href="https://facebook.com/Mncedcy R Thabekoolo"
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
                                </motion.ul>
                            </motion.div>
                        </motion.div>
                        <motion.div
                            initial={{opacity:0,x:300, scale:0.25}}
                            animate={{opacity:1,scale:1,x:0,y:0}}
                            transition={{duration:2,ease:"easeOut"}}
                            className="pricing-head_before hero-img max-lg:absolute max-lg:top-40 max-lg:left-20"
                        >
                            <div className="relative flex justify-center items-center overflow-hidden size-80 rounded-full p-[6px] card ring-[1px] shadow-[0_0_25px_5px_rgba(0,191,255,0.9)]">
                                <img
                                    src="/mnceX.JPG"
                                    alt="hero"
                                    className="z-[1] w-full h-full rounded-full object-cover shadow-[0_15px_30px_-5px_rgba(151,65,252,0.2)]"
                                />
                            </div>
                        </motion.div>

                    </div>
                    <motion.div
                        viewport={{ once: false}}
                        initial={{opacity:0,scale:0.5}}
                        animate={{opacity:1,scale:1}}
                        whileInView="visible"
                        transition={{delay:2, duration:2,ease:"easeOut"}}
                        className="relative w-full mt-15">
                        <motion.div
                            className="relative grid grid-cols-4   w-full py-3 pl-20 rounded-xl bg-s2 backdrop-blur-[2px]
                                    shadow-[0_0_15px_2px_rgba(0,191,255,0.9)] "
                            style={{ filter: "url(#neonGlow)" }}
                        >
                            {plans.map((plan, index) => (
                                <React.Fragment key={`plan-${index}`}>
                                    <div className="flex flex-col items-start text-white font-bold font-stretch-condensed font-mono ">
                                        <div className="text-2xl">
                                            <CountUp
                                                key={`exp-${monthly}-${loopKey}-${index}`}
                                                start={plan.initialValue}
                                                end={monthly ? plan.initialValue : plan.yearsOfExpirience}
                                                duration={10}
                                                preserveValue
                                                onEnd={() => {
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

                                    <div className="flex flex-col items-start text-white font-bold font-mono ">
                                        <div className="text-3xl">
                                            <CountUp
                                                key={`proj-${monthly}-${loopKey}-${index}`}
                                                start={plan.initialValue}
                                                end={monthly ? plan.initialValue : plan.completedProjects}
                                                duration={10}
                                                preserveValue
                                                onEnd={() => {
                                                    setTimeout(() => {
                                                        setLoopKey(k => k + 1);
                                                    }, 5000);
                                                }}
                                                className="mr-1 text-3xl"
                                            />
                                        </div>
                                        <div className="mt-2 uppercase text-center">{plan.projectsTitle}</div>
                                    </div>

                                    <div className="flex flex-col items-start text-white font-bold font-mono ">
                                        <div className="text-3xl">
                                            <CountUp
                                                key={`commit-${monthly}-${loopKey}-${index}`}
                                                start={plan.initialValue}
                                                end={monthly ? plan.initialValue : plan.codeCommit}
                                                duration={10}
                                                preserveValue
                                                useEasing={false}
                                                onEnd={() => {
                                                    setTimeout(() => {
                                                        setLoopKey(k => k + 1);
                                                    }, 5000);
                                                }}
                                                className="mr-1 text-3xl"
                                            />
                                            +
                                        </div>
                                        <div className="mt-2 uppercase">{plan.codeCommitTitle}</div>
                                    </div>

                                    <div className="flex flex-col items-start text-white font-bold font-mono ">
                                        <div className="text-3xl">
                                            ~
                                            <CountUp
                                                key={`client-${monthly}-${loopKey}-${index}`}
                                                start={plan.initialValue}
                                                end={monthly ? plan.initialValue : plan.clients}
                                                duration={10}
                                                preserveValue
                                                onEnd={() => {
                                                    setTimeout(() => {
                                                        setLoopKey(k => k + 1);
                                                    }, 5000);
                                                }}
                                                className="ml-1 text-3xl"
                                            />
                                        </div>
                                        <div className="mt-2 uppercase">{plan.clientTitle}</div>
                                    </div>
                                </React.Fragment>
                            ))}
                        </motion.div>
                        </motion.div>
                    </motion.div>
            </Element>
        </section>
    );
};

export default Hero;