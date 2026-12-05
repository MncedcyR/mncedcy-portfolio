import clsx from "clsx";
import type { MouseEventHandler, ReactNode } from "react";

type ButtonProps = {
    icon?: string;
    children: ReactNode;
    containerClassName?: string;
    onClick?: MouseEventHandler<HTMLButtonElement>;
};

const Button = ({icon, children, containerClassName, onClick}: ButtonProps) => {
    const Inner = () => (
        <>
      <span className="relative flex items-center min-h-[30px] px-4 g7 rounded-2xl  group-hover:before:opacity-100 overflow-hidden">

          {icon && (
              <span className="absolute -left-[1px]">
            <img
                src={icon}
                alt="circle"
                className="size-10 mr-5 object-contain z-10 rounded-[50%]"
            />
        </span>
          )}

          <span className="relative ml-7 z-2 font-poppins base-bold text-p1 uppercase">
          {children}
        </span>
      </span>

            <span className="glow-before glow-after" />
        </>
    );
    return (
        <button
            className={clsx(
                "relative p-0.5 g7 rounded-2xl  group",
                containerClassName,
            )}
            onClick={onClick}
        >
            <Inner />
        </button>
    );
};
export default Button;
