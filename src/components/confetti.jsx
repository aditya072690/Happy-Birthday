"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export default function Confetti() {
  const [confetti, setConfetti] = useState([])

  useEffect(() => {
    // Generate confetti pieces
    const bgColors = [
      "bg-rose-500",
      "bg-purple-500",
      "bg-yellow-400",
      "bg-blue-400",
      "bg-green-400",
      "bg-red-400",
      "bg-pink-300",
      "bg-purple-300",
    ]
    const textColors = [
      "text-rose-500",
      "text-purple-500",
      "text-yellow-400",
      "text-blue-400",
      "text-green-400",
      "text-red-400",
      "text-pink-400",
      "text-purple-400",
    ]

    const shapes = ["rounded-full", "rounded", "rounded-sm", "heart-shape"]

    const count = typeof window !== "undefined" && window.innerWidth < 480 ? 50 : 90

    const newConfetti = Array.from({ length: count }).map((_, i) => {
      const shape = shapes[Math.floor(Math.random() * shapes.length)]
      const colorClass = shape === "heart-shape"
        ? textColors[Math.floor(Math.random() * textColors.length)]
        : bgColors[Math.floor(Math.random() * bgColors.length)]
      return {
        id: i,
        x: Math.random() * 100,
        y: -10 - Math.random() * 10,
        size: 5 + Math.random() * 10,
        color: colorClass,
        shape,
        duration: 3 + Math.random() * 5,
        delay: Math.random() * 5,
      }
    })

    setConfetti(newConfetti)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-20">
      {confetti.map((piece) => (
        <motion.div
          key={piece.id}
          className={`absolute ${piece.color} ${piece.shape === "heart-shape" ? "heart" : piece.shape}`}
          style={{
            left: `${piece.x}%`,
            top: `${piece.y}%`,
            width: piece.size,
            height: piece.size,
          }}
          animate={{
            y: ["0vh", "110vh"],
            x: [
              `${piece.x}%`,
              `${piece.x + (Math.random() * 20 - 10)}%`,
              `${piece.x + (Math.random() * 20 - 10)}%`,
              `${piece.x + (Math.random() * 20 - 10)}%`,
            ],
            rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      ))}
    </div>
  )
}
