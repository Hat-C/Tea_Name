import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { create } from '../lib/api-user.js';
import { signin } from '../lib/api-auth.js';
import auth from '../lib/Auth-helper.js';

export default function Login() {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [busy, setBusy] = useState(false);

    // Sign In button (also runs when the user presses Enter in a field)
    async function handleSignIn(event) {
        event.preventDefault(); // stops the browser from reloading and putting the password in the URL
        setMessage('');
        if (!username || !password) {
            setMessage('Please enter a username and password.');
            return;
        }
        setBusy(true);
        try {
            // the server reads "username" and "password" from the request body
            const data = await signin({ username: username, password: password });
            if (data?.token) {
                auth.authenticate(data, () => navigate('/feed'));
            } else {
                setMessage(data?.message || data?.error || 'Sign in failed.');
            }
        } catch (err) {
            setMessage('Could not reach the server.');
        } finally {
            setBusy(false);
        }
    }

    // Register button
    async function handleRegister() {
        setMessage('');
        if (!username || !password) {
            setMessage('Enter a username and a password (6 or more characters), then press Register.');
            return;
        }
        setBusy(true);
        try {
            const data = await create({ user_name: username, password });
            if (data?.error) {
                setMessage(data.error);
            } else {
                // log the new user straight in
                const session = await signin({ username, password });
                if (session?.token) {
                    auth.authenticate(session, () => navigate('/feed'));
                } else {
                    setMessage('Account created. You can sign in now.');
                }
            }
        } catch (err) {
            setMessage('Could not reach the server.');
        } finally {
            setBusy(false);
        }
    }

    return (
        <div>
            <h1>Log In</h1>

            <form onSubmit={handleSignIn}>
                <div>
                    <label htmlFor="username">Username:</label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        value={username}
                        required
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={password}
                        required
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <button type="submit" disabled={busy}>Sign In</button>
                <button type="button" disabled={busy} onClick={handleRegister}>Register</button>
            </form>

            {message && <p role="alert">{message}</p>}
        </div>
    );
}