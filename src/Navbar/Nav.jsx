import React from "react";
import "./Nav.css";
import { NavLink } from "react-router-dom";

function Nav() {
  return (
    <ul>
      <li>
        <NavLink className="link" to="/">
          Home
        </NavLink>
      </li>
      <li>
        <NavLink className="link" to="/feeding">
          Feeding
        </NavLink>
      </li>

      <li>
        <NavLink className="link" to="/ballmill">
          Ballmill
        </NavLink>
      </li>

      <li>
        <NavLink className="link" to="/spiral">
          Spiral
        </NavLink>
      </li>

      <li>
        <NavLink className="link" to="/tecineer">
          Tecineer
        </NavLink>
      </li>

      <li>
        <NavLink className="link" to="/filtering">
          Filtering
        </NavLink>
      </li>
    </ul>
  );
}

export default Nav;
