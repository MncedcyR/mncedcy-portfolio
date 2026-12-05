import clsx from "clsx";
import type { MouseEventHandler, ReactNode } from "react";
import { Marker } from "./Marker.tsx";

type ButtonProps = {
    icon?: string;
    children: ReactNode;
    href?: string;
    containerClassName?: string;
    onClick?: MouseEventHandler<HTMLButtonElement>;
    markerFill?: string;
};

const Button = ({
                    icon,
                    children,
                    href,
                    containerClassName,
                    onClick,
                    markerFill,
                }: ButtonProps) => {
    const Inner = () => (
        <>
      <span className="relative flex items-center min-h-[40px] w-fit px-4 g4 rounded-2xl inner-before  group-hover:before:opacity-100 overflow-hidden">
        <span className="absolute -left-[1px]">
          <Marker fill={markerFill} />
        </span>

          {icon && (
              <img
                  src={icon}
                  alt="circle"
                  className="size-10 mr-5 object-contain z-10 rounded-[50%]"
              />
          )}

          <span className="relative z-2 font-poppins base-bold text-p1 uppercase">
          {children}
        </span>
      </span>

            <span className="glow-before glow-after" />
        </>
    );
    return href ? (
        <a
            className={clsx(
                "relative p-0.5 g5 rounded-2xl shadow-500 group cursor-pointer",
                containerClassName,
            )}
            href={href}
        >
            <Inner />
        </a>
    ) : (
        <button
            className={clsx(
                "relative p-0.5 g5 rounded-2xl shadow-500 group flex items-center justify-center cursor-pointer",
                containerClassName,
            )}
            onClick={onClick}
        >
            <Inner />
        </button>
    );
};
export default Button;
