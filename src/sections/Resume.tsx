import { Element } from "react-scroll";
import { useState } from "react";
import WhyHireMe from "./WhyHireMe.tsx";
import SectionWrapper from "../hoc/SectionWrapper.tsx";
import { motion } from "framer-motion";

const Resume = () => {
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
      <section className="relative">
        <Element name="resume">
          <div className="container">
            <div className="pricing-head_before relative">
              <motion.h3
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                  variants={headingVariants}
                  className="h3 mx-auto font-bold mt-14 mb-7 max-w-fit text-p4 border-b-1 border-p1/30"
                  style={{ filter: "url(#neonGlow)" }}
              >
                <span className="text-p1">My</span> Resume
              </motion.h3>

              {/* Optional: Wrap WhyHireMe with motion.div if needed */}
              <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
              >
                <WhyHireMe />
              </motion.div>
            </div>
          </div>
        </Element>
      </section>
  );
};

export default SectionWrapper(Resume, "resume");