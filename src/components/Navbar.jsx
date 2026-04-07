import { Link } from "react-scroll";

export default function Navbar() {
  return (
    <nav className="flex justify-center items-center px-8 py-4 bg-gradient-to-r from-accent2 to-sitebg3/90 fixed top-0 w-full z-50 border-b border-pink-300/50 backdrop-blur-md cursor-default">
      <ul className="flex space-x-8 text-heading">
        <li>
          <Link
            to="work"
            smooth
            duration={500}
            className="cursor-pointer px-4 py-2 rounded-full font-semibold text-heading hover:bg-gradient-to-r hover:from-accent1 hover:to-accent2 hover:text-white transition-all duration-300"
          >
            Work
          </Link>
        </li>

        <li>
          <Link
            to="about"
            smooth
            duration={500}
            className="cursor-pointer px-4 py-2 rounded-full font-semibold text-heading hover:bg-gradient-to-r hover:from-accent1 hover:to-accent2 hover:text-white transition-all duration-300"
          >
            About
          </Link>
        </li>
      </ul>
    </nav>
  );
}
