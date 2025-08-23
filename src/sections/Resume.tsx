import { Element } from "react-scroll";
import { useState } from "react";
import WhyHireMe from "./WhyHireMe.tsx";
import SectionWrapper from "../hoc/SectionWrapper.tsx";
import { motion } from "framer-motion";
import {useInView} from "react-intersection-observer";

const Resume = () => {


  const [ref, inView] = useInView({
    triggerOnce: false, // 👈 allow re-triggering if needed
    threshold: 0.0,
  });
  const [isOpen, setIsOpen] = useState(false);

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

  return (
      <section
          ref={ref}
          animate={inView ? "show" : "hidden"}
          className="relative">
        <Element name="resume">
          <div className="container">
            <div className=" relative">
              <motion.h3
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.4 }}
                  variants={headingVariants}
                  className="h3 mx-auto  mt-14 mb-7  border-b-1 border-p1/30 "
                  style={{ filter: "url(#neonGlow)" }}
              >
                <div className="flex flex-col">
                  <span className="text-p1/70 text-xs uppercase mb-2 leading-relaxed tracking-[3px]">know me more</span>
                  <span className="text-p4 tracking-[2px] font-bold">My Resume</span>
                </div>
              </motion.h3>
              {/* Optional: Wrap WhyHireMe with motion.div if needed */}
              <motion.div>
                <WhyHireMe />
              </motion.div>
            </div>
          </div>
        </Element>
      </section>
  );
};

export default SectionWrapper(Resume, "resume");