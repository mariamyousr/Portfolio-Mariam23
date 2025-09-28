"use client"
import { motion } from "framer-motion";
import AnmationHome from "../AnmationHome/AnmationHome";
// import { Link } from 'next/link';

export default function Hero() {
  return (
    <section >
      <div >
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="md:text-5xl text-3xl text-pink-400 font-bold mb-3 "
        >
          Mariam Y. 🌺
        </motion.h1>

        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
       
        >
         <AnmationHome/>
        </motion.p>
        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.9 }}
        className="md:text-md  text-pink-200 mb-10 mt-5"
        >
              React.js & Next.js Frontend Developer <br />
         🌟 Creating elegant, modern, and user-friendly interfaces
        </motion.p>

        <motion.a
          href="/" 
          // download=""
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="bg-pink-100 font-medium  text-blue-400 py-3 rounded-xl px-8" 
        >
          Download CV
        </motion.a>
      </div>
    </section>
  );
}

