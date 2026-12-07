
import React from 'react';
import { create } from "../lib/api-user.js";
import { signin } from "../lib/api-auth.js";

function Login() {
    return (
        <div>
            <h1>Log In</h1>

            <form>
                <div>
                    <label htmlFor="username">Username:</label>
                    <label htmlFor="username">Username:</label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        required
                    />
                </div>
                <button type="submit">Sign In</button>
                <button type="submit">Register</button>
            </form>
        </div>
    );
}

export default Login;
