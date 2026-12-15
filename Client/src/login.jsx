
import React from 'react';
import { create } from "../lib/api-user.js";
import { signin } from "../lib/api-auth.js";
import { Navigate, useLocation, useNavigate } from 'react-router-dom';

function Login() {

    const [username, setUsername] = useState();
    const [password, setPassword] = useState();
    const navigate = useNavigate();
    //trying this lmk if it fails ^

    function logIn() {
        const abortController = new AbortController();
        const signal = abortController.signal;
        signIn(signal).then((data) => {
            if (data?.error) {
                console.log(data.error);
            } else {
                //tell it to go to feed, you don't need to be logged in to view it just send it there automatically
                Navigate('/feed');
                //This would be the line to do that if it works it should send the user to listing
            }
        });
        return () => abortController.abort();
    }

    return (
        <div>
            <h1>Log In</h1>

            <form>
                <div>
                    <label htmlFor="username">Username:</label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        required
                        onChange={e => setUsername(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        required
                        onChange={e => setPassword(e.target.value)}
                    />
                </div>
                <button type="submit">Sign In</button>
                <button type="submit">Register</button>
            </form>
        </div>
    );
}

export default Login;
