import {Element, Link as LinkScroll} from "react-scroll";

import {useState} from "react";
import clsx  from "clsx";

const Education = () => {

    const [isOpen, setIsOpen] = useState(false);
    const [monthly, setMonthly] = useState(false);

    const NavLink = ({ title }) => (

        <LinkScroll
            onClick={() => setIsOpen(false)}
                    to={title}
                    offset={-100}
                    smooth
                    activeClass="nav-active"
                    className="base-bold text-p4  transition-colors duration-500
                    cursor-pointer  hover:text-black max-lg:my-4 max-lg:h5 my-4
                     py-2 px-14 rounded-[5px]  hover:bg-p1 bg-s2 shadow-lg shadow-500">
            {title.charAt(0).toUpperCase() + title.slice(1)}
        </LinkScroll>
    );

    return (
        <section className="relative">
            <Element name="resume">
                <div  className="container">
                    <div className="pricing-head_before relative">
                        <h3 className="h3 mx-auto font-bold mt-14 mb-14  max-w-fit  text-p4 " style={{ filter: 'url(#neonGlow)' }}>
                            <span className="text-p1">My</span> Resume
                        </h3>
                        <div className="relative mx-auto z-4 grid grid-cols-2  w-full">
                            <div className="flex flex-col justify-start items-start  pr-25">
                                <h2 className=" text-2xl font-bold text-p5  pb-7">
                                    Why Hire Me?
                                </h2>
                                <p className="max-w-440 leading-relaxed  mb-6 body-1 text-p4 text-[16px] max-md:mb-10">
                                    My skills skajaj dasddad dasdasd a as eded asssssssssss</p>
                                <ul className="flex flex-col text-[12px]">
                                    <NavLink title="expeience" />
                                    <NavLink title="education" />
                                    <NavLink title="skills" />
                                    <NavLink title="about" />
                                </ul>

                            </div>
                            <div className="">
                                <h2 className=" text-2xl font-bold text-p5  pb-7">Renderd Heading</h2>
                            </div>
                            </div>
                        <div className="pricing-bg">
                            <img
                                src="/bg-outlines.svg"
                                width={980}
                                height={380}
                                alt="outline"
                                className="relative z-2"/>

                            <img
                                src="/bg-outlines-fill.png"
                                width={980}
                                height={380}
                                alt="outline"
                                className="absolute inset-0 mix-blend-soft-light opacity-5"/>

                        </div>
                        </div>

                    </div>
            </Element>
        </section>
    );
};

export default Education;