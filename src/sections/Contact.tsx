import { Element } from "react-scroll";
import Button from "../components/Button.tsx";
import { motion } from "framer-motion";
import SequentialSVGs from "../components/ SequentialSVGs.tsx";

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

const Contact = () => {
    return (
        <section className="relative" id="contacts">
            <Element name="contacts">
                <div className="container ">
                    <div className=" relative flex  px-10 gap-20 py-25 mb-30">
                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: false, amount: 0.4 }}
                                variants={headingVariants}
                                className="flex-1 text-white bg-s2/60  p-5 rounded-[5px] shadow-[0_0_8px_1px_rgba(0,191,255,0.9)]"
                                style={{ filter: "url(#neonGlow)" }}
                            >
                            <span className="text-p1/80 tracking-[2px] uppercase font-bold">let Get in touch</span>
                            <h6 className="text-p4 text-5xl tracking-[2px] font-bold  mb-5 ">Contact.</h6>
                            <div className="text-p1/50 mb-10 flex flex-row gap-20" >
                                <span >PHONE: +27 78 178 2674</span>
                                <span >EMAIL: thabekooloomncedcy@gmail.com</span>
                            </div>

                            <form action="" className="  flex flex-col gap-5 ">
                                <div className="flex flex-col gap-1">
                                    <label className="text-p5 tracking-[2px] uppercase font-bold">Name</label>
                                    <input type="text"  className=" p-2 rounded-[3px] focus:outline-none bg-s1/40 shadow-[0_0_4px_1px_rgba(0,191,255,0.9)]"/>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <label className="text-p5 tracking-[2px] uppercase font-bold">Email</label>
                                    <input type="email"  className=" p-2 rounded-[3px] focus:outline-none bg-s1/40 shadow-[0_0_4px_1px_rgba(0,191,255,0.9)]"/>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <label className="text-p5 tracking-[2px] uppercase font-bold">Your Message</label>
                                <textarea  rows={8} className=" p-2 rounded-[3px] focus:outline-none bg-s1/40 shadow-[0_0_4px_1px_rgba(0,191,255,0.9)]"/>
                                </div>
                                <button
                                    type="submit"
                                    className="relative p-0.5 g5 rounded-[3px]  flex items-center justify-center min-h-[40px] cursor-pointer">
                                    Send
                                </button>
                            </form>
                            </motion.div>
                        <motion.div className="flex-1 relative">
                            <SequentialSVGs/>
                        </motion.div>
                    </div>
                </div>
            </Element>
        </section>
    );
};





export default Contact;