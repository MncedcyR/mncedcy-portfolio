import NavLiink from "../components/NavLiink.tsx";
import { useState } from "react";
import { FaReact, FaNodeJs, FaJava, FaHtml5, FaPhp } from 'react-icons/fa';
import { SiTailwindcss, SiTypescript, SiCplusplus,SiFrontendmentor, SiGmail, SiGooglemaps } from 'react-icons/si';
import { FaUser, FaBirthdayCake, FaVenusMars, FaPhone } from 'react-icons/fa';
import { motion,AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionWrapper from "../hoc/SectionWrapper.tsx";
import {fadeIn} from "../utils/motion.ts";
import Tilt from 'react-parallax-tilt';



const skills = [
  { name: "React", icon: <FaReact /> }, { name: "Node.js", icon: <FaNodeJs /> }, { name: "Tailwind", icon: <SiTailwindcss /> }, { name: "Java", icon: <FaJava /> }, { name: "PHP", icon: <FaPhp /> },
  { name: "HTML", icon: <FaHtml5 /> }, { name: "C++", icon: <SiCplusplus /> }, { name: "TypeScript", icon: <SiTypescript /> },
];

const WhyHireMe = ({index}) => {
  const [activeTab, setActiveTab] = useState("experience");

  const [ref, inView] = useInView({
    triggerOnce: false, // 👈 allow re-triggering if needed
    threshold: 0.0,
  });

  const containerVariants = (staggerChildren) => {
    return {
      hidden: {},
      show: {
        transition: {
          staggerChildren: staggerChildren,
        },
      },
    }

  };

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

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };
  const contentMap = {
    experience: (
        <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants(0.3)}
            className="space-y-4"
        >
          <motion.p
              variants={itemVariants}
              className="max-w-440 leading-relaxed mb-6 body-1 text-p5 text-[16px] max-md:mb-10 pb-5"
          >
            Not a man of many, hopefully my work and achievement can express the
            disciplined, self-driven and guy to go for/to me.
          </motion.p>

          <motion.div
              variants={containerVariants(0.8)}
              className="grid grid-cols-2 justify-between gap-4"
          >
            {[...Array(4)].map((_, index) => (
                <motion.div
                    key={index}
                    variants={itemVariants}
                    className="p-4 rounded text-white bg-s2 shadow-lg"
                >
                  <span className="text-p1 font-bold">2022-225</span>
                  <h6 className="font-semibold text-[18px] mt-4 mb-11">
                    Full Stack Developer
                  </h6>
                  <div className="inline-flex items-center space-x-2 text-p5 font-bold">
                    <div className="dot" />
                    <span>FNB Academy Inc.</span>
                  </div>
                </motion.div>
            ))}
          </motion.div>
        </motion.div>
    ),
    education: (
        <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants(0.8)}
            className="space-y-4"
        >

          {/* Intro Paragraph */}
          <motion.p
              variants={itemVariants}
              className="max-w-440 leading-relaxed mb-6 body-1 text-p5 text-[16px] max-md:mb-10 pb-5"
          >
            Not a man of many, hopefully my work and achievement can express the
            disciplined, self-driven and guy to go for/to me.
          </motion.p>

          {/* Experience Grid */}
          <motion.div
              className="grid grid-cols-2 justify-between gap-4"
          >
            {[...Array(3)].map((_, index) => (
                <motion.div
                    key={index}
                    variants={itemVariants}
                    className="p-4 rounded text-white bg-s2 shadow-lg"
                >
                  <span className="text-p1 font-bold">2022-225</span>
                  <h6 className="font-semibold text-[18px] mt-4 mb-11">
                    Full Stack Developer
                  </h6>
                  <div className="inline-flex items-center space-x-2 text-p5 font-bold">
                    <div className="dot" />
                    <span>FNB Academy Inc.</span>
                  </div>
                </motion.div>
            ))}
          </motion.div>
        </motion.div>
    ),

    skills: (
        <motion.div
            key={activeTab}
            initial="hidden"
            animate="show"
            exit="hidden"
            variants={fadeIn("bottom", "spring", 0.5, 2.25)}
        >
             {/* Intro Paragraph */}
          <motion.p  className="max-w-440 leading-relaxed mb-11 body-1 text-p5 text-[16px] max-md:mb-10 pb-5">
                   Not a man of many, hopefully my work and achievement can express the
                    disciplined, self-driven and guy to go for/to me.
          </motion.p>

               {/* Skills Grid */}
          <motion.div variants={containerVariants(0.3)} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
                <Tilt
                    key={index}
                    tiltMaxAngleX={15}
                    tiltMaxAngleY={15}
                    glareEnable={true}
                    glareMaxOpacity={0.2}
                    scale={1.05}
                    transitionSpeed={400}
                    className="w-full rounded-3xl bg-transparent"
                >
                  <motion.div
                      variants={itemVariants}
                      className="skill-card p-8 bg-p2/10 shadow-lg flex flex-col items-center justify-center rounded-3xl"
                  >
                    <div className="text-4xl text-p1">{skill.icon}</div>
                    <p className="mt-2 font-semibold text-white">{skill.name}</p>
                  </motion.div>
                </Tilt>
            ))}
           </motion.div>
        </motion.div>
),


  about: (
        <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.6 }}
            variants={containerVariants(0.3)}
        >
          {/* Paragraph stays animated but separate */}
          <motion.p
              variants={itemVariants}
              className="max-w-440 leading-relaxed mb-11 body-1 text-p5 font-bold text-[16px] max-md:mb-10 pb-5"
          >
            Not a man of many, hopefully my work and achievement can express the
            disciplined, self-driven and guy to go for/to me.
          </motion.p>

          {/* Grid container with staggered children */}
          <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-p5 text-[14px] font-bold"
          >
            {[
              { icon: <FaUser className="w-5 h-5 text-p1" />, label: "Name", value: "Mncedcy R" },
              { icon: <SiFrontendmentor className="w-5 h-5 text-p1" />, label: "Education", value: "Diploma in IT" },
              { icon: <FaBirthdayCake className="w-5 h-5 text-p1" />, label: "Age", value: "23" },
              { icon: <FaVenusMars className="w-5 h-5 text-p1" />, label: "Gender", value: "Male" },
              { icon: <FaPhone className="w-5 h-5 text-p1" />, label: "Number", value: "+268 79219725" },
              { icon: <SiGmail className="w-5 h-5 text-p1" />, label: "Email", value: "thabekooloomncedcy@gmail.com" },
              { icon: <SiGooglemaps className="w-5 h-5 text-p1" />, label: "Location", value: "Nhlangano, Eswatini" },
              { icon: <SiFrontendmentor className="w-5 h-5 text-p1" />, label: "Occupation", value: "Frontend Dev " },
            ].map((item, index) => (
                <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex items-center gap-3"
                >
                  {item.icon}
                  <span>
          <strong>{item.label}:</strong> {item.value}
        </span>
          </motion.div>
      ))}
    </motion.div>
  </motion.div>
    ),
  };

  return (

      <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={containerVariants(0.8)}
          className="grid grid-cols-[1fr_2px_1fr] gap-10 z-4"
      >


      {/* Left Column */}
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.4 }}
            variants={headingVariants}
            className="flex flex-col justify-start items-start pr-15">
          <motion.h2  className="text-2xl font-bold text-p1 pb-7">
            Why Hire Me?
          </motion.h2>
          <motion.p  className="max-w-440 leading-relaxed mb-11 body-1 text-p5 font-bold text-[16px] max-md:mb-10">
            Not a man of many, hopefully my work and achievement can express the disciplined, self-driven and guy to go for/to me.
          </motion.p>


          <motion.ul className="flex flex-col text-[16px]">
            {["experience", "education", "skills", "about"].map((tab) => (
                <NavLiink
                    key={tab}
                    variants={itemVariants}
                    title={tab}
                    onClick={() => setActiveTab(tab)}
                    isActive={activeTab === tab.charAt(0).toUpperCase() + tab.slice(1) }/>
            ))}
          </motion.ul>
        </motion.div>

        {/* Mid Column — Separator with Circle */}
        <motion.div
            variants={fadeIn("bottom", "tween", 0.5, 1.25)} className="flex flex-col justify-start items-center">
          {/* Circle */}
          <motion.div variants={itemVariants} className="w-1 h-1 rounded-full bg-p1/30 "/>
          {/* Vertical Line */}
          <motion.div variants={itemVariants} className="w-[1px] h-full flex-1 bg-gradient-to-b from-p1/30 to-p1/20 opacity-60"/>
          {/* Circle */}
          <motion.div variants={itemVariants} className="w-1 h-1 rounded-full bg-p1/20 "/>
        </motion.div>

        {/* Right Column */}
        <AnimatePresence mode="wait">
          <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.4 }}
              variants={headingVariants}// 👈 use containerVariants here for entrance
              className="flex flex-col"
          >
            <motion.h2
                className="text-2xl font-bold text-p1 pb-7  "
            >
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1) }
            </motion.h2>

            <motion.div
                key={activeTab} initial="hidden"
                animate="show"
                exit="hidden"
                variants={fadeIn("bottom", "spring", 0.5, 2.95)}
            >
              {contentMap[activeTab]}
            </motion.div>
          </motion.div>
        </AnimatePresence>
</motion.div>
  );
};

export default SectionWrapper(WhyHireMe,"WhyHireMe") ;
