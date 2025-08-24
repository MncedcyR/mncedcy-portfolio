import { Link as LinkScroll } from "react-scroll";
import {useState,useEffect} from "react";
import clsx from "clsx";
import {Marker} from "../components/Marker.tsx";
import Button from "../components/Button.tsx";
import {motion} from "framer-motion";
import {zoomIn} from "../utils/motion.ts";



const Header = () => {

    const [hasScroll, setHasScroll] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setHasScroll(window.scrollY > 32);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // @ts-ignore
    const NavLink = ({ title }) => (

        <LinkScroll
            onClick={() => setIsOpen(false)}
            to={title}
            spy={true}
            smooth={true}
            offset={-100}
            activeClass="nav-active"
            className="base-bold text-p4 uppercase transition-colors duration-500 cursor-pointer hover:text-p1 max-lg:my-4 max-lg:h5"
        >
            {title}
        </LinkScroll>
    );


    return (
        <motion.header
            className={clsx(
                "fixed top-0 left-0 z-50 w-full py-3 transition-all duration-500 max-lg:py-4",
                hasScroll && "py-2 bg-black-100 backdrop-blur-[8px]",
            )}
        >
            <div
                className={clsx(
                    "w-full max-lg:fixed max-lg:top-0 max-lg:left-0 max-lg:w-full max-lg:bg-s2 max-lg:opacity-0",
                    isOpen ? "max-lg:opacity-100" : "max-lg:pointer-events-none",
                )}
            >
            <motion.div className="container flex justify-between items-center px-16">
                <motion.h1
                    initial={{opacity:0,scale:0.5}}
                    animate={{opacity:1,scale:1}}
                    transition={{delay:0.5, duration:2,ease:"easeOut"}}
                    className="text-white font-mono font-bold text-[18px]">
                    <span className="text-p1 font-mono text-[18px] font-bold font-stretch-condensed m-2">
                        Dev</span>
                        Mncedcy R</motion.h1  >

                <span className="py-2"><Marker /></span>
                    <motion.ul
                        initial={{opacity:0,scale:0.5}}
                        animate={{opacity:1,scale:1}}
                        transition={{delay:1, duration:2,ease:"easeOut"}}
                        className="flex max-lg:block max-lg:px-12 border-1 border-s3 rounded-7xl ">
                        <li className="nav-li">
                            <NavLink title="hero" />
                            <div className="dot" />
                            <NavLink title="resume" />
                            <div className="dot" />
                            <NavLink title="Projects" />
                            <div className="dot" />
                            <NavLink title="contacts" />
                        </li>
                </motion.ul>
                <Marker />
                <motion.div
                    initial={{opacity:0,scale:0.5}}
                    animate={{opacity:1,scale:1}}
                    transition={{delay:1.5, duration:2,ease:"easeOut"}}>
                    <Button icon='/hireme.svg'>HIRE ME</Button>
                </motion.div>


            </motion.div>
            </div>
        </motion.header>
    );
}

export default Header;