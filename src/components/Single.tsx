import {motion} from "framer-motion";
import { FaArrowAltCircleRight ,FaArrowAltCircleLeft} from 'react-icons/fa';
import type { RefObject } from "react";
import type { items as projects } from "../constrants";

type SingleProps = {
    items: typeof projects;
    scrollRef: RefObject<HTMLDivElement | null>;
};

const Single = ({ items, scrollRef }: SingleProps) => {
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
                {items.map((item) => (
                    <motion.div
                        key={item.id}
                        className="w-[1024px] flex-shrink-0 flex  px-20 mb-30 gap-10 overflow-hidden "
                        initial={{ opacity: 0, x: 100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        {/* Image Block */}
                        <motion.div className="flex-1 bg-s2 rounded-[8px] overflow-hidden shadow-[0_0_8px_1px_rgba(0,191,255,0.9)] w-full h-full">
                            <img
                                src={item.img}
                                alt=""
                                className="w-[700px] h-[300px] object-fill rounded-[8px]"
                            />
                        </motion.div>

                        {/* Text Block */}
                        <motion.div className="flex-1">
                            <h4 className="text-p4 mb-4 mt-8 text-4xl font-bold">{item.title}</h4>
                            <p className="text-p5 text-[16px]">{item.description}</p>
                            <button className="relative my-7  border-none text-s2 font-bold bg-p1/80 p-2 hover:p-3 rounded-[8px] cursor-pointer">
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

export default Single;
