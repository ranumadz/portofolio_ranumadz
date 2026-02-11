import { motion } from "framer-motion"

function BubbleName({ text }) {
  return (
    <span className="inline-flex flex-wrap justify-end">
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          whileHover={{
            y: -8,
            scale: 1.2,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 12,
          }}
          className="inline-block cursor-pointer"
        >
          {char}
        </motion.span>
      ))}
    </span>
  )
}

export default BubbleName