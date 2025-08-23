// export const staggerContainer = (
//     staggerChildren: number = 0.2,
//     delayChildren: number = 0
// ) => ({
//     hidden: {},
//     show: {
//         transition: {
//             staggerChildren,
//             delayChildren,
//         },
//     },
// });
//
// export const slideIn = (
//     direction = "right",
//     type = "tween",
//     delay = 0,
//     duration = 1.6 // slower transition
// ) => ({
//     hidden: {
//         x: direction === "left" ? -120 : direction === "right" ? 120 : 0,
//         opacity: 0,
//     },
//     show: {
//         x: 0,
//         opacity: 1,
//         transition: {
//             type,
//             delay,
//             duration,
//             ease: "easeInOut", // smoother easing
//         },
//     },
// });

export const textVariant = (delay) => {
    return {
        hidden: {
            y: -50,
            opacity: 0,
        },
        show: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                duration: 1.25,
                delay: delay,
            },
        },
    };
};

export const fadeIn = (direction, type, delay, duration) => {
    return {
        hidden: {
            x: direction === "left" ? 100 : direction === "right" ? -100 : 0,
            y: direction === "up" ? 100 : direction === "down" ? -100 : 0,
            opacity: 0,
        },
        show: {
            x: 0,
            y: 0,
            opacity: 1,
            transition: {
                type: type,
                delay: delay,
                duration: duration,
                ease: "easeOut",
            },
        },
    };
};

export const zoomIn = (delay, duration) => {
    return {
        hidden: {
            scale: 0,
            opacity: 0,
        },
        show: {
            scale: 1,
            opacity: 1,
            transition: {
                type: "tween",
                delay: delay,
                duration: duration,
                ease: "easeOut",
            },
        },
    };
};

export const slideIn = (direction, type, delay, duration) => {
    return {
        hidden: {
            x: direction === "left" ? "-100%" : direction === "right" ? "100%" : 0,
            y: direction === "up" ? "100%" : direction === "down" ? "100%" : 0,
        },
        show: {
            x: 0,
            y: 0,
            transition: {
                type: type,
                delay: delay,
                duration: duration,
                ease: "easeOut",
            },
        },
    };
};

export const staggerContainer = (staggerChildren, delayChildren) => {
    return {
        hidden: {},
        show: {
            transition: {
                staggerChildren: staggerChildren,
                delayChildren: delayChildren || 0,
            },
        },
    };
};


 export const headingVariants = () => {
     return {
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
};