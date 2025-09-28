"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import imag from "@/assets/FreshCart.jpg";
import LinkedPosts from "@/assets/LinkedPosts.png";
import travel from "@/assets/Travel.jpg"
import dash from "@/assets/dash.jpg"

import { FaLink } from "react-icons/fa";
export default function HeroProjects() {
  return (
    <section>
      <div className="container mx-auto px-6">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-pink-400 relative inline-block  mb-16">
            Projects
            <span className="absolute left-0 -bottom-1 w-[60%] h-1 bg-gradient-to-r  from-pink-400 to-pink-500 rounded"></span>
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
         

          {/* كارد 2 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-white/5 backdrop-blur-md rounded-lg overflow-hidden shadow-lg hover:scale-105 transform transition duration-300">
              <Image
                src={LinkedPosts}
                alt="Project 1"
                className="w-full h-48 object-cover"
              />
              <div className="p-5">
                <h3 className="text-xl font-semibold mb-2 text-pink-500">
                  Linked Posts Social-App
                </h3>
                <p className="text-gray-300 mb-3">
                  A social media web app for creating, sharing, and engaging
                  with posts in a simple and modern way
                </p>
                <div className="flex gap-2 text-sm text-pink-300 mb-4">
                  <span>React.js</span>
                  <span>Tailwind</span>
                  <span>JavaScript</span>
                </div>
                <div className="flex gap-4">
                  <Link
                    href="https://so-app-three.vercel.app/"
                    className="hover:text-pink-800 transition-colors text-pink-500 bg-white shadow-lg rounded-2xl p-2 flex items-center "
                  >
                    Live demo <FaLink size={15} className="ms-1" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* كارد 3 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="bg-white/5 backdrop-blur-md rounded-lg overflow-hidden shadow-lg hover:scale-105 transform transition duration-300">
              <Image src={travel} alt="Project 1" className="w-full h-48 object-cover" />
              <div className="p-5">
                <h3 className="text-xl font-semibold mb-2 text-pink-500">
                  Travel_App
                </h3>
                <p className="text-gray-300 mb-3">
                  Discover breathtaking destinations and plan your perfect trip with ease. Your next adventure starts here!
                </p>
                <div className="flex gap-2 text-sm text-pink-300 mb-4">
                  <span>Next.js</span>
                  <span>Tailwind</span>
                  <span>JavaScript</span>
                </div>
                <div className="flex gap-4">
                  <Link
                    href="https://rehlatak-next-js.vercel.app/"
                    className="hover:text-pink-800 transition-colors text-pink-500 bg-white shadow-lg rounded-2xl p-2 flex items-center "
                  >
                    Live demo <FaLink size={15} className="ms-1" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* كارد 4  ////////////////////////////////////////////////////////////*/}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="bg-white/5 backdrop-blur-md rounded-lg overflow-hidden shadow-lg hover:scale-105 transform transition duration-300">
              <Image
                src={imag}
                alt="Project 1"
                className="w-full h-48 object-cover"
              />
              <div className="p-5">
                <h3 className="text-xl font-semibold mb-2 text-pink-500">
                  FrashCart-E-Commerce Website
                </h3>
                <p className="text-gray-300 mb-3">
                  A modern eCommerce web app for seamless shopping experience..
                </p>
                <div className="flex gap-2 text-sm text-pink-300 mb-4">
                  <span>React.js</span>
                  <span>Tailwind</span>
                  <span>JavaScript</span>
                </div>
                <div className="flex gap-4">
                  <Link
                    href="https://e-commerce11-taupe.vercel.app"
                    className="hover:text-pink-800 transition-colors text-pink-500 bg-white shadow-lg rounded-2xl p-2 flex items-center"
                  >
                    Live demo <FaLink size={15} className="ms-1" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
          {/* /////////////////////////////////// */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="bg-white/5 backdrop-blur-md rounded-lg overflow-hidden shadow-lg hover:scale-105 transform transition duration-300">
              <Image
                src={dash}
                alt="Project 1"
                className="w-full h-48 object-cover"
              />
              <div className="p-5">
                <h3 className="text-xl font-semibold mb-2 text-pink-500">
                  Admin_Dashbaord
                </h3>
                <p className="text-gray-300 mb-3">
                Developed a dashboard to present and manage important data with a neat, intuitive design.
                  Emphasized clarity and efficient data handling..
                </p>
                <div className="flex gap-2 text-sm text-pink-300 mb-4">
                  <span>React.js</span>
                  <span>Styled component</span>
                  <span>JavaScript</span>
                </div>
                <div className="flex gap-4">
                  <Link
                    href="https://mariamyousr.github.io/Admin-Dashboard11/"
                    className="hover:text-pink-800 transition-colors text-pink-500 bg-white shadow-lg rounded-2xl p-2 flex items-center"
                  >
                    Live demo <FaLink size={15} className="ms-1" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
