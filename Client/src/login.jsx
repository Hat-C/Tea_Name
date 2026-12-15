
import React from 'react';
import { create } from "../lib/api-user.js";
import { signin } from "../lib/api-auth.js";
import { Navigate, useLocation, useNavigate } from 'react-router-dom';

const Login = () => {

    const [username, setUsername] = useState();
    const [password, setPassword] = useState();
    const navigate = useNavigate();
    //trying this lmk if it fails ^

    const [prompt, setPrompt] = useState();

    function signUp() {
        const abortController = new AbortController();
        const signal = abortController.signal;
        user = {user_name: username, password: password}
        create(user).then((data) => {
            if (data.error) {
                setValues({ ...values, error: data.error});
            } else {
                setPrompt("account created");
                setOpen(true);
            }
        });
    }

    function logIn() {
        const abortController = new AbortController();
        const signal = abortController.signal;
        user = {user_name: username, password: password}
        signIn(user).then((data) => {
            if (data?.error) {
                console.log(data.error);
                setPrompt("could not log in");
            } else {
                setPrompt("logging in");
                auth.authenticate(data, () => {
                    setValues({ ...values, error: "", redirectToReferrer: true });
                });
                //tell it to go to feed, you don't need to be logged in to view it just send it there automatically
                navigate('/feed');
                //This would be the line to do that if it works it should send the user to listing
            }
        });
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
                <button type="submit" onclick={signUp()}>Sign In</button>
                <button type="submit" onclick={logIn()}>Register</button>
                <p>{prompt}</p>
            </form>
        </div>
    );
}

export default Login;
