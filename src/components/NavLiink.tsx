import clsx from "clsx";

// NavLink.jsx
const NavLink = ({ title, onClick, isActive }) => (
  <li
    onClick={() => onClick(title)}
    className={clsx(
        "base-bold text-p4 transition-colors duration-500 cursor-pointer" +
        " hover:text-black max-lg:my-4 max-lg:h5 my-4 py-2 px-25 rounded-[5px] hover:bg-p1/50 bg-p2/10 shadow-lg ",
        isActive ? "font-bold bg-p1/30" : "text-gray-700"
    )}
  >
    {title.charAt(0).toUpperCase() + title.slice(1) }
  </li>
);

export default NavLink;
