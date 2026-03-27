import { motion } from "framer-motion";
import { FaInstagram, FaDiscord } from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 px-8 bg-sitebg text-sitetext text-center cursor-default"
    >
      {/* Heading */}
      <motion.h3
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-extrabold mb-4 text-heading"
      >
        About Me
      </motion.h3>

      {/* Gradient divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 0.6 }}
        className="w-32 h-1 mx-auto mb-8 bg-gradient-to-r from-accentbrown to-heading rounded-full"
      ></motion.div>

      {/* Paragraph */}
      <motion.p
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto text-sitetext leading-relaxed mb-12 text-lg"
      >
      I am committed to delivering professional, high quality designs that help authors and publishers attract their ideal readers and elevate their digital presence.
      </motion.p>

      {/* Optional profile image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="mb-12"
      >
          <img
        src="/asset/elena.jpeg"
        alt="Elena Creatives"
        className="mx-auto w-60 h-60 object-cover rounded-full 
           border-4 border-accentbrown shadow-lg 
           transition-transform duration-300 hover:scale-105"
      />

      </motion.div>

      {/* Social Icons */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex justify-center space-x-6 mb-12"
      >
        <a
          href="https://www.instagram.com/elena.baig_aut.des?igsh=cmtjdnRsMGxpZDNq"
          target="_blank"
          rel="noreferrer"
          className="w-12 h-12 flex items-center justify-center rounded-full border border-accentbrown text-accentbrown text-2xl hover:scale-110 hover:bg-gradient-to-r hover:from-accentbrown hover:to-heading hover:text-white transition-all duration-300  hover:shadow-lg hover:shadow-accentbrown/30">
          <FaInstagram />
        </a>
      </motion.div>

      {/* Footer */}
      <footer className="border-t border-gray-800 pt-6">
        <p className="text-gray-500 text-sm">
          © 2025 Elena Creative. All rights reserved.
        </p>
      </footer>
    </section>
  );
}
