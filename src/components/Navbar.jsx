import React from "react";
import { Link } from "react-router-dom";

const Navbar =() =>{
    return(
        <div>
        <ul className="">
            <li>HomePage</li>
            <li>Cosmetics</li>
            <li>Women wear</li>
            <li>Men wear</li>
            <li><input type="search" placeholder="search..."/>Search</li>
            <li><Link to={"/register"}>Sign up</Link></li>
            <li><Link to={"/login"}>Login</Link></li>
            <li>Cart</li>
        </ul>
        </div>
    )
}
export default Navbar;