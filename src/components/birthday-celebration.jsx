"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Heart, Sparkles, Gift, Cake, Star } from "lucide-react"
import Confetti from "react-confetti"

export default function BirthdayCelebration() {
  const [isCardOpen, setIsCardOpen] = useState(false)

  return (
    <div className="flex flex-col items-center relative overflow-hidden p-4 safe-pb">
      {/* 🎉 Confetti when card is opened */}
      {isCardOpen && <Confetti numberOfPieces={250} recycle={false} />}

      {/* Title Section */}
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
        className="relative mb-4"
      >
        <h1 className="text-4xl sm:text-5xl font-extrabold text-center bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-3 drop-shadow-lg">
          Happy Birthday My Love!
        </h1>
        <div className="flex justify-center gap-4">
          <Cake className="w-8 h-8 text-pink-500" />
          <Sparkles className="w-8 h-8 text-yellow-400" />
          <Heart className="w-8 h-8 text-rose-500" />
          <Star className="w-8 h-8 text-purple-500" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-semibold text-center text-rose-600 mt-2">
          To My Cutiepie 💖
        </h3>
      </motion.div>

      {/* 🎁 Magic Gift Card */}
      <motion.div
        className="w-full max-w-md mx-auto my-4 sm:my-6 perspective-1000"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <div
          className="relative w-full h-56 sm:h-64 cursor-pointer"
          onClick={() => setIsCardOpen(!isCardOpen)}
        >
          <motion.div
            className="absolute inset-0 rounded-3xl shadow-2xl flex items-center justify-center backface-hidden"
            animate={{ rotateY: isCardOpen ? 180 : 0 }}
            transition={{ duration: 0.8 }}
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Gift Box Front */}
            <div className="absolute inset-0 bg-gradient-to-r from-rose-400 via-pink-500 to-purple-600 rounded-3xl p-8 sm:p-10 flex flex-col items-center justify-center text-white ring-2 ring-white/40 shadow-2xl">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute top-4 right-4"
              >
                <Sparkles className="w-7 h-7 text-yellow-200" />
              </motion.div>
              <p className="text-lg font-medium mb-5">Tap to open your surprise 💌</p>
              <motion.div
                animate={{ scale: [1, 1.15, 1], rotate: [0, 4, -4, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Gift className="w-16 h-16 text-white" />
              </motion.div>
            </div>
          </motion.div>

          {/* Inside Card */}
          <motion.div
            className="absolute inset-0 bg-white rounded-3xl shadow-2xl flex flex-col items-center justify-center p-5 sm:p-6 border-2 border-pink-200 backface-hidden"
            animate={{ rotateY: isCardOpen ? 0 : -180 }}
            transition={{ duration: 0.8 }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <p className="text-purple-700 font-medium mb-2 sm:mb-3 text-base sm:text-lg leading-relaxed text-center">
              Happy Birthday, my cutiepie 👑💖 <br />
              May Shri Dwarkadhish bless your life with love, joy, and endless dreams 🌸🙏🎂.
            </p>
            <p className="text-pink-600 font-semibold mb-3 sm:mb-4 text-center">
              You are my forever blessing, my smile, and my sweetest dream 💕✨
            </p>
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              <Heart className="w-10 h-10 stroke-none fill-rose-500 drop-shadow-lg" />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Message */}
      <motion.div
        className="w-full max-w-md mt-4 sm:mt-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <div className="text-center">
          <p className="text-base sm:text-lg text-purple-700 mb-2 sm:mb-3 font-medium leading-relaxed">
            May every wish you make today be blessed by Dwarkadhish ✨💐.  
            You deserve the universe, and I’ll always be by your side 💖.
          </p>
          <p className="text-pink-600 font-semibold text-xl">
            Forever yours… together, always 🫶
          </p>
        </div>
      </motion.div>
    </div>
  )
}
