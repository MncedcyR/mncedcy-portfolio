import {Element, Link as LinkScroll} from "react-scroll";

import {useState} from "react";

const Education = () => {

    const [isOpen, setIsOpen] = useState(false);

    const NavLink = ({ title }) => (

        <LinkScroll
            onClick={() => setIsOpen(false)}
                    to={title}
                    offset={-100}
                    spy
                    smooth
                    activeClass="nav-active"
                    className="base-bold text-p4  transition-colors duration-500
                    cursor-pointer  hover:text-black max-lg:my-4 max-lg:h5 my-2
                     py-1 px-14 rounded-[5px]  hover:bg-p1 bg-s2 shadow-lg">
            {title.charAt(0).toUpperCase() + title.slice(1)}
        </LinkScroll>
    );

    return (
        <section className="relative">
            <Element name="education">
                <div  className="container">
                    <div className="relative flex">
                        <div className="relative grid grid-cols-2  w-full py-8">
                            <div className="">
                                <h2 className=" text-xl font-bold text-p1  pb-7">Another col</h2>
                            </div>
                            <div className="flex flex-col justify-end items-end  pr-30">
                                <h2 className=" text-xl font-bold text-p1  pb-7">
                                    Why Hire Me?
                                </h2>
                                <ul className="flex flex-col text-[12px]">
                                    <NavLink title="expeience" />
                                    <NavLink title="education" />
                                    <NavLink title="skills" />
                                    <NavLink title="about" />

                                </ul>
                            </div>
                        </div>
                    </div>
                </div>


            </Element>
        </section>
    );
};

export default Education;