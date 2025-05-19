import React from "react";
import { NavLink, useNavigate } from "react-router";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? " text-blue-500" : "")}
                to="/home"
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? " text-blue-500" : "")}
                to="/allPlants"
              >
                All Plants
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? " text-blue-500" : "")}
                to="/addPlant"
              >
                Add Plant
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? " text-blue-500" : "")}
                to="/myPlants"
              >
                My Plants
              </NavLink>
            </li>
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">Mango Tree</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
              <NavLink
                className={({ isActive }) => (isActive ? " text-blue-500" : "")}
                to="/home"
              >
                Home
              </NavLink>
            </li>
          <li>
            <NavLink
              className={({ isActive }) => (isActive ? " text-blue-500" : "")}
              to="/allPlants"
            >
              All Plants
            </NavLink>
          </li>
          <li>
            <NavLink
              className={({ isActive }) => (isActive ? " text-blue-500" : "")}
              to="/addPlant"
            >
              Add Plant
            </NavLink>
          </li>
          <li>
            <NavLink
              className={({ isActive }) => (isActive ? " text-blue-500" : "")}
              to="/myPlants"
            >
              My Plants
            </NavLink>
          </li>
        </ul>
      </div>
      <div className="navbar-end gap-3">
        <button
          onClick={() => navigate("/register")}
          className="bg-green-400 text-black w-20 py-2 rounded"
        >
          Register
        </button>
        <button
          onClick={() => navigate("/login")}
          className="bg-green-400 text-black w-20 py-2 rounded"
        >
          Login
        </button>
        <button className="bg-blue-400 text-white px-3 py-2 rounded">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
