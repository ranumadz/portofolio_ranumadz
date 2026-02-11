import { motion } from "framer-motion"

function AnimatedText({ text }) {
  return (
    <h1 className="text-3xl md:text-5xl font-bold mb-4 flex justify-end flex-wrap">
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          whileHover={{
            y: -10,
            scale: 1.2,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
          }}
          className="inline-block cursor-pointer"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </h1>
  )
}

export default AnimatedText