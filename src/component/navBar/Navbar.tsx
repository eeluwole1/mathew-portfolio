import { Link, NavLink } from "react-router-dom";

const base =
  "px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200";
const getLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? `${base} bg-[#0f2236] text-white`
    : `${base} text-black hover:bg-gray-100`;

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-gray-200">
      <nav className="mx-auto max-w-6xl h-14 px-4 flex items-center justify-between">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-3 whitespace-nowrap font-bold tracking-tight text-black hover:opacity-80 transition"
        >
          <img
            src={`${import.meta.env.BASE_URL}logo.svg`}
            alt=""
            width={53}
            height={28}
            className="h-7 w-auto"
          />
          <span className="hidden sm:inline">Elusiyan Mathew Eluwole</span>
          <span className="sr-only sm:hidden">Elusiyan Mathew Eluwole</span>
        </Link>

        {/* Nav Links */}
        <div className="flex gap-1">
          <NavLink end to="/" className={getLinkClass}>
            Home
          </NavLink>
          <NavLink to="/projects" className={getLinkClass}>
            Projects
          </NavLink>
          <NavLink to="/contact" className={getLinkClass}>
            Contact
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
