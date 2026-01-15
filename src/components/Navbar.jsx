import { NavLink } from "react-router-dom";

export default function Navbar() {
  const activeClass = "text-blue-500 font-bold";

  return (
    <nav className="bg-gray-800 text-white p-4 flex space-x-4">
      <NavLink to="/" className={({ isActive }) => isActive ? activeClass : ""}>Home</NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? activeClass : ""}>About</NavLink>
      <NavLink to="/users" className={({ isActive }) => isActive ? activeClass : ""}>Users</NavLink>
    </nav>
  );
}
