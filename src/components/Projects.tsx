import {motion, useScroll} from "framer-motion";
import { Element } from "react-scroll";
import {useRef} from "react";
import Single from "../components/Single.tsx";
import {items} from "../constrants";
import { headingVariants } from "../utils/motion.ts";

const Projects = () => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const { scrollXProgress } = useScroll({ container: scrollRef });

    const title = "</>"
    return (
            <section className="relative">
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
            </section>
    );
};

export default Projects;
