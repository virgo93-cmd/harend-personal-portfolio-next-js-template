'use client'
import React, { ReactNode } from 'react'
import { motion, Variants } from "framer-motion"

interface SlideUpProps {
    children: ReactNode;
    delay?: number;
}

const SlideUp = ({ children, delay = 1 }: SlideUpProps) => {
    const slideLeftVariants: Variants = {
        offscreen: {
            y: 40,
            opacity: 0
        },
        onscreen: {
            y: 0,
            opacity: 1,
            transition: {
                // type: "spring",
                // bounce: 0.4,
                duration: 0.6,
                delay: (delay === 1 ? 0 : 0.1 * delay)
            }
        }
    };
    return (
        <motion.div
            variants={slideLeftVariants}
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0 }}
        >
            {children}
        </motion.div>
    )
}

export default SlideUp