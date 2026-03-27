import { Link } from "react-scroll";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 
    bg-black/60 backdrop-blur-md 
    fixed top-0 w-full z-50 
    border-b border-purple-900/40 cursor-default">

      <h1 className="text-2xl font-bold text-navbar">
        Elena Creatives
      </h1>

      <ul className="flex space-x-8 text-navbar">
        <li>
          <Link
            to="work"
            smooth
            duration={500}
            className="cursor-pointer hover:bg-gradient-to-r hover:from-accentbrown hover:to-heading hover:text-white transition-all duration-300 font-semibold px-2 rounded"
          >
            Work
          </Link>
        </li>

        <li>
          <Link
            to="about"
            smooth
            duration={500}
            className="cursor-pointer hover:bg-gradient-to-r hover:from-accentbrown hover:to-heading hover:text-white transition-all duration-300 font-semibold px-2 rounded"
          >
            About
          </Link>
        </li>
      </ul>
    </nav>
  );
}
