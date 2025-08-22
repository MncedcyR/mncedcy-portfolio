import {motion, useTransform} from "framer-motion";
import { Element } from "react-scroll";
import {useInView} from "react-intersection-observer";
import {useSpring,useScroll} from "framer-motion";
import {useEffect, useRef, useState} from "react";
import { FaArrowAltCircleRight ,FaArrowAltCircleLeft} from 'react-icons/fa';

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
const items = [
    {
        id: 1,
        title: "React Project",
        img:"https://imgs.search.brave.com/pTVgj8oPlkh8VaR7vvIcmQmD6e_XByUejo4cxnlz7W8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYXJr/ZXQtcmVzaXplZC5l/bnZhdG91c2VyY29u/dGVudC5jb20vcHJl/dmlld3MvZmlsZXMv/NDQzOTU0NTQyL3Rh/ZWFybi1pbmxpbmUu/cG5nP3c9NTkwJmg9/MzAwJmNmX2ZpdD1j/cm9wJmNyb3A9dG9w/JmZvcm1hdD1hdXRv/JnE9ODUmcz02ZWU3/MjczM2JmNDM2ODdl/OTg4Y2VkMGVjMGQ1/NzljZDRhMmMwNjRl/Y2QyOGQ0NmI2ZjVk/ZDhkOTZlMWI3MGIy",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
        id: 2,
        title: "Movie App",
        img:"https://imgs.search.brave.com/pTVgj8oPlkh8VaR7vvIcmQmD6e_XByUejo4cxnlz7W8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYXJr/ZXQtcmVzaXplZC5l/bnZhdG91c2VyY29u/dGVudC5jb20vcHJl/dmlld3MvZmlsZXMv/NDQzOTU0NTQyL3Rh/ZWFybi1pbmxpbmUu/cG5nP3c9NTkwJmg9/MzAwJmNmX2ZpdD1j/cm9wJmNyb3A9dG9w/JmZvcm1hdD1hdXRv/JnE9ODUmcz02ZWU3/MjczM2JmNDM2ODdl/OTg4Y2VkMGVjMGQ1/NzljZDRhMmMwNjRl/Y2QyOGQ0NmI2ZjVk/ZDhkOTZlMWI3MGIy",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
        id: 3,
        title: "E-commerce Website",
        img:"https://imgs.search.brave.com/pTVgj8oPlkh8VaR7vvIcmQmD6e_XByUejo4cxnlz7W8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYXJr/ZXQtcmVzaXplZC5l/bnZhdG91c2VyY29u/dGVudC5jb20vcHJl/dmlld3MvZmlsZXMv/NDQzOTU0NTQyL3Rh/ZWFybi1pbmxpbmUu/cG5nP3c9NTkwJmg9/MzAwJmNmX2ZpdD1j/cm9wJmNyb3A9dG9w/JmZvcm1hdD1hdXRv/JnE9ODUmcz02ZWU3/MjczM2JmNDM2ODdl/OTg4Y2VkMGVjMGQ1/NzljZDRhMmMwNjRl/Y2QyOGQ0NmI2ZjVk/ZDhkOTZlMWI3MGIy",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
        id: 4,
        title: "Todi-list App",
        img:"https://imgs.search.brave.com/pTVgj8oPlkh8VaR7vvIcmQmD6e_XByUejo4cxnlz7W8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYXJr/ZXQtcmVzaXplZC5l/bnZhdG91c2VyY29u/dGVudC5jb20vcHJl/dmlld3MvZmlsZXMv/NDQzOTU0NTQyL3Rh/ZWFybi1pbmxpbmUu/cG5nP3c9NTkwJmg9/MzAwJmNmX2ZpdD1j/cm9wJmNyb3A9dG9w/JmZvcm1hdD1hdXRv/JnE9ODUmcz02ZWU3/MjczM2JmNDM2ODdl/OTg4Y2VkMGVjMGQ1/NzljZDRhMmMwNjRl/Y2QyOGQ0NmI2ZjVk/ZDhkOTZlMWI3MGIy",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
        id: 5,
        title: "Weather App",
        img:"https://imgs.search.brave.com/pTVgj8oPlkh8VaR7vvIcmQmD6e_XByUejo4cxnlz7W8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYXJr/ZXQtcmVzaXplZC5l/bnZhdG91c2VyY29u/dGVudC5jb20vcHJl/dmlld3MvZmlsZXMv/NDQzOTU0NTQyL3Rh/ZWFybi1pbmxpbmUu/cG5nP3c9NTkwJmg9/MzAwJmNmX2ZpdD1j/cm9wJmNyb3A9dG9w/JmZvcm1hdD1hdXRv/JnE9ODUmcz02ZWU3/MjczM2JmNDM2ODdl/OTg4Y2VkMGVjMGQ1/NzljZDRhMmMwNjRl/Y2QyOGQ0NmI2ZjVk/ZDhkOTZlMWI3MGIy",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },

];

const Single = ({ item}) => {
    const scrollRef = useRef<HTMLDivElement>(null);


    const scrollLeft = () => {
        scrollRef.current?.scrollBy({
            left: -1024,
            behavior: "smooth",
        });
    };

    const scrollRight = () => {
        scrollRef.current?.scrollBy({
            left: 1024,
            behavior: "smooth",
        });
    };

    return (
        <section className="relative w-full overflow-hidden">
            {/* Left Arrow */}
            <button
                onClick={scrollLeft}
                className="absolute left-0 top-1/4 transform  z-10 bg-transparent text-white p-2  text-3xl"
            >
            <FaArrowAltCircleLeft className="text-p1/60 " />
            </button>

            {/* Scrollable Container */}
            <div
                ref={scrollRef}
                className="flex flex-row overflow-hidden scroll-smooth snap-x snap-mandatory no-scrollbar z-[-10]"
            >
                {items.map((item, index) => (
                    <motion.div
                        key={index}
                        className="w-[1024px] flex-shrink-0 flex  px-20 mb-30 gap-10 overflow-hidden "
                        initial={{ opacity: 0, x: 100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        {/* Image Block */}
                        <motion.div className="flex-1 bg-p1 rounded-3xl overflow-hidden">
                            <img
                                src={item.img}
                                alt=""
                                className="w-full h-full object-cover rounded-3xl"
                            />
                        </motion.div>

                        {/* Text Block */}
                        <motion.div className="flex-1">
                            <h4 className="text-p4 mb-4 mt-8 text-4xl font-bold">{item.title}</h4>
                            <p className="text-p5 text-[16px]">{item.description}</p>
                            <button className="my-7 border-none text-s2 font-bold bg-p1/80 p-2 rounded-[8px] cursor-pointer">
                                View Project
                            </button>
                        </motion.div>
                    </motion.div>
                ))}
            </div>
            {/* Right Arrow */}
            <button
                onClick={scrollRight}
                className="absolute right-0 top-1/4 transform -translate-y-1/2 z-10 bg-transparent text-3xl p-2 rounded-full"
            >
                <FaArrowAltCircleRight className="text-p1/60 " />
            </button>
        </section>
    );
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
                            <motion.div className="sticky z-10">
                                <motion.h2
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: false, amount: 0.4 }}
                                    variants={headingVariants}
                                    className="font-bold mt-24 mb-4 text-p1 flex flex-col text-5xl tracking-[3px]"
                                    style={{ filter: "url(#neonGlow)" }}
                                >
                            <span className="text-p1/70 text-xs uppercase mb-2 leading-relaxed tracking-[4px]">
                                  now Meet mia
                                 </span>
                                    <div className="flex flex-row items-center">
                                        {title}
                                        <h1 className="text-p4 font-bold">Projects</h1>
                                    </div>
                                </motion.h2>
                            </motion.div>
                            <motion.div  className="w-full h-1 bg-p1 mb-20 "  />
                            {/* 👇 Horizontal scroll container */}
                            <Single items={items} scrollRef={scrollRef} />
                        </div>
                    </div>
                </Element>
            </motion.section>
    );
};

export default Projects;