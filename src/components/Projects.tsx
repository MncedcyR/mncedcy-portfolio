import {motion} from "framer-motion";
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

    const refx = useRef(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const [scrollX, setScrollX] = useState(0);


    const [ref, inView] = useInView({
        triggerOnce: false, // 👈 allow re-triggering if needed
        threshold: 0.0,
    });

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        let frameId: number;

        const updateScroll = () => {
            const maxScroll = el.scrollWidth - el.clientWidth;
            const currentScroll = el.scrollLeft;
            const progress = maxScroll > 0 ? currentScroll / maxScroll : 0;
            setScrollX(progress);

            frameId = requestAnimationFrame(updateScroll);
        };

        frameId = requestAnimationFrame(updateScroll);

        return () => cancelAnimationFrame(frameId);
    }, []);

    const scaleX = useSpring(scrollX, {
        stiffness: 100,
        damping: 100,
    });


    const title = "</>"
    return (
            <motion.section
                ref={ref}
                animate={inView ? "show" : "hidden"}
                className="relative">
                <Element name="Projects">
                    <div className="container"
                    ref={refx}>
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
                                <motion.div   className="w-full h-0.5 bg-p1 mb-20 "  />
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