import React from 'react';
import { Link } from 'react-router-dom';
import logoImage from './logo.png';
export default function Layout() {
    return (
    <div>
    <img src={logoImage} alt="logo" />
    <h1>TeaName</h1>
    <nav>
    <Link to="/">Home</Link> | <Link to="/listing">Listings</Link> |
    <Link to="/login">Login</Link>
    </nav>
    <hr />
    </div>
    );
}
//<img src={logoImage} alt="logo" />