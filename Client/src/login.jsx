
import React from 'react';

function Login() {
    return (
        <div>
            <h1>Log In</h1>

            <form>
                <div>
                    <label htmlFor="username">Username:</label>
                    <input
                        type="username"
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
            </form>
        </div>
    );
}

export default Login;
