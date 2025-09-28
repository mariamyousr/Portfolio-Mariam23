"use client";
import { motion } from "framer-motion";

export default function HeroAbout() {
  return (
    <section className=" ">
      <motion.div
        className=""
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }} // يظهر مرة واحدة بس
      >
        <div className="flex justify-center ">
          <h2 className="text-5xl font-bold text-pink-400 relative inline-block  mb-10">
            About me
            <span className="absolute left-0 -bottom-1 w-[60%] h-1 bg-gradient-to-r from-pink-400 to-pink-500 rounded"></span>
          </h2>
        </div>

        <div className="">
          {" "}
          <p className="p-3 text-lg md:text-xl leading-relaxed">
            Hey there! I’m{" "}
            <span className="text-pink-500 font-semibold">Mariam</span> ✨,{" "}
            <span className="text-pink-200 font-semibold">
              currently studying Computers & Information Department of IS
            </span>{" "}
            , and diving deep into Frontend Development.
          </p>
          <p className="p-3">
            {/* I have about one year of practical experience building personal and
            freelance projects like <span className="text-pink-200 font-semibold">Dashboards and E-Commerce</span>  sites, always
            aiming for elegant, user-friendly interfaces */}
            I have about one year of practical experience building personal and
            freelance projects like <span className="text-pink-500 font-semibold">Dashboards and E-Commerce</span> sites, 
            <span className="text-pink-500 font-semibold"> and 6
            months of volunteering as a Frontend Mentor</span>, helping others learn
            and improve their skills, always aiming for elegant, user-friendly
            interfaces.
          </p>
          <p className="p-3">
            Main stack:{" "}
            <span className="text-pink-500 font-semibold">
              React • Next.js • TailwindCSS • TypeScript • JavaScript
            </span>
            I’m all about pixel-perfect UI/UX and creating calm, modern vibes
            for users.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
