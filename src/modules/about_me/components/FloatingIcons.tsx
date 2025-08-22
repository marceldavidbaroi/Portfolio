import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaCode,
  FaLaptopCode,
  FaProjectDiagram,
  FaTools,
} from "react-icons/fa";

const icons = [FaCode, FaLaptopCode, FaProjectDiagram, FaTools];

interface FloatingIconsProps {
  count?: number; // number of floating icons per section
}

interface IconData {
  top: number;
  left: number;
  rotate: number;
  icon: any;
}

const FloatingIcons: React.FC<FloatingIconsProps> = ({ count = 6 }) => {
  const [floatingIcons, setFloatingIcons] = useState<IconData[]>(
    Array.from({ length: count }).map(() => ({
      top: Math.random() * 80,
      left: Math.random() * 80,
      rotate: Math.random() * 360,
      icon: icons[Math.floor(Math.random() * icons.length)],
    }))
  );

  // Update target positions every 7 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setFloatingIcons((prevIcons) =>
        prevIcons.map((icon) => ({
          ...icon,
          top: Math.random() * 80,
          left: Math.random() * 80,
          rotate: Math.random() * 360,
        }))
      );
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {floatingIcons.map((iconData, idx) => {
        const IconComp = iconData.icon;
        return (
          <motion.div
            key={idx}
            className="absolute text-[3rem] sm:text-[4rem] md:text-[5rem] text-[var(--color-accent-4)] opacity-15 pointer-events-none"
            animate={{
              top: [
                `${iconData.top}%`,
                `${iconData.top + (Math.random() * 10 - 5)}%`,
              ],
              left: [
                `${iconData.left}%`,
                `${iconData.left + (Math.random() * 10 - 5)}%`,
              ],
              rotate: [
                iconData.rotate,
                iconData.rotate + (Math.random() * 360 - 180),
              ],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          >
            <IconComp />
          </motion.div>
        );
      })}
    </>
  );
};

export default FloatingIcons;
