import { Link } from "react-scroll";
import { FaInstagram, FaDiscord } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex flex-col justify-center items-center text-center h-screen bg-sitebg text-sitetext overflow-hidden cursor-default">
      {/* Animated gradient glow background */}
      <div className="absolute inset-0 -z-10">
        <div className="w-[800px] h-[800px] bg-red-600/20 rounded-full blur-3xl animate-pulse absolute top-[-200px] left-[-200px]" />
        <div className="w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-3xl animate-pulse absolute bottom-[-150px] right-[-150px]" />
      </div>

      {/* Animated Main heading */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-7xl font-extrabold text-heading"
      >
        Elena Creatives
      </motion.h2>

      {/* Animated tagline */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="mt-4 max-w-xl text-sitetext"
      >
        Professional ebook cover design • Genre specific artwork • Author branding • Market ready visuals
      </motion.p>

      {/* Animated button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <Link
          to="work"
          smooth={true}
          duration={500}
          className="mt-8 px-8 py-3 border border-sitebg3 text-accentbrown rounded-lg hover:bg-gradient-to-r hover:from-accentbrown hover:to-heading hover:text-white transition-all duration-300 cursor-pointer inline-block"
        >
          View My Work
        </Link>
      </motion.div>

      {/* Social Icons with hover animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="flex justify-center space-x-6 mt-6"
      >
        <a
          href="https://www.instagram.com/elena.baig_aut.des?igsh=cmtjdnRsMGxpZDNq"
          target="_blank"
          rel="noreferrer"
          className="w-12 h-12 flex items-center justify-center rounded-full 
            border border-sitebg3 text-accentbrown text-2xl 
            hover:scale-110 hover:bg-gradient-to-r hover:from-accentbrown hover:to-heading hover:text-white 
            transition-all duration-300 hover:shadow-lg hover:shadow-accentbrown/30"
        >
          <FaInstagram />
        </a>

      </motion.div>

    </section>
  );
}
