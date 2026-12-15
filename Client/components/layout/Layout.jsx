import React from 'react';
import { Link } from 'react-router-dom';
import logoImage from './logo.png';
export default function Layout() {
    return (
    <div>
    <img src={logoImage} alt="logo" />
    <h1>TeaName</h1>
    <nav>
    <Link to="/sign">Login</Link> |
    <Link to="/feed">Posts</Link>
    </nav>
    <hr />
    </div>
    );
}
//<img src={logoImage} alt="logo" />