import {motion, useScroll} from "framer-motion";
import { Element } from "react-scroll";
import {useInView} from "react-intersection-observer";
import {useSpring} from "framer-motion";
import {useEffect, useRef, useState} from "react";
import Single from "../components/Single.tsx";
import {items} from "../constrants";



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

const Projects = () => {
    const ref = useRef(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    const { scrollXProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"],
    });


    const scaleX = useSpring(scrollXProgress, {
        stiffness: 100,
        damping: 100,
    });




    const title = "</>"
    return (
            <motion.section
                ref={ref}
                className="relative">
                <Element name="Projects">
                    <div className="container">
                        <div className="relative mt-10">
                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: false, amount: 0.4 }}
                                variants={headingVariants}
                                className="relative z-10 flex flex-col items-end">
                                <motion.h2
                                    className="font-bold mt-24 mb-4 text-p1 flex flex-col text-4xl tracking-[3px]"
                                    style={{ filter: "url(#neonGlow)" }}
                                >
                            <span className="text-p1/70 text-xs uppercase mb-2 leading-relaxed tracking-[4px]">
                                  featured work
                                 </span>
                                    <div className="flex flex-row items-center">
                                        {title}
                                        <h1 className="text-p4 font-bold">Projects</h1>
                                    </div>
                                </motion.h2>
                                <motion.div
                                    style={{ scaleX: scrollXProgress}}
                                    className="w-full h-0.5 bg-p1 mb-20 origin-left"
                                />
                            </motion.div>
                            {/* 👇 Horizontal scroll container */}
                            <Single items={items} scrollRef={scrollRef} />
                        </div>
                    </div>
                </Element>
            </motion.section>
    );
};

export default Projects;