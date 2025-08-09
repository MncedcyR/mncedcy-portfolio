// NavLink.jsx
const NavLink = ({ title, onClick, isActive }) => (
    <li
        className={`base-bold text-p4  transition-colors duration-500
                    cursor-pointer  hover:text-black max-lg:my-4 max-lg:h5 my-4
                     py-2 px-25 rounded-[5px]  hover:bg-p1 bg-s2 shadow-lg shadow-500" ${
            isActive ? "font-bold text-blue-500" : "text-gray-700"
        }`}
        onClick={() => onClick(title)}
    >
        {title.charAt(0).toUpperCase() + title.slice(1)}
    </li>
);

export default NavLink;