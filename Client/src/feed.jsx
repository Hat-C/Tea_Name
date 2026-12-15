import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { list } from '../lib/api-post.js';
import { list as listUsers } from '../lib/api-user.js';
import auth from '../lib/Auth-helper.js';
import './feed.css';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';


// Turns 150 into "2m 30s", 120 into "2m", 45 into "45s"
function formatSteep(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    if (minutes && seconds) return `${minutes}m ${seconds}s`;
    if (minutes) return `${minutes}m`;
    return `${seconds}s`;
}

// Turns an ingredient into "45 mg asbestos" or "1 unit of thing"
function formatIngredient(ingredient) {
    const { ingredient_name, measure_numeric, measure_unit } = ingredient;
    if (measure_unit === 'item') {
        const plural = measure_numeric === 1 ? 'unit' : 'units';
        return `${measure_numeric} ${plural} of ${ingredient_name}`;
    }
    return `${measure_numeric} ${measure_unit} ${ingredient_name}`;
}

export default function Posts() {
    //const toPostEdit = useNavigate();


    const [posts, setPosts] = useState([]);
    const [usernames, setUsernames] = useState({});
    const [error, setError] = useState('');

    
    // The signed-in user's id, or undefined if nobody is signed in
    const currentUserId = auth.isAuthenticated()?.user?._id;


    const createPost = () => {
        const post = {
            post_title: "title",
            user_id: currentUserId,
            steep_in_seconds: 0,
            waterNeededValue: 0,
            waterNeededUnit: "ml",
            ingredients: []
        }
        create(post).then((data) => {
            if (data.error) {
                setValues({ ...values, error: data.error});
            } else {
                useNavigate('/postEdit/'+data._id);
                setOpen(true);
            }
        });
    }

    const updatePost = (post_id) => {
        useNavigate('/postEdit/'+post_id);
    }

    useEffect(() => {
        const abortController = new AbortController();
        const { signal } = abortController;

        list(signal)
            .then((data) => {
                if (data?.error) setError(data.error);
                else setPosts(data);
            })
            .catch((err) => {
                if (err.name !== 'AbortError') setError('Could not load posts.');
            });

        // Posts only store user_id, so look up each user's name
        listUsers(signal)
            .then((users) => {
                if (Array.isArray(users)) {
                    const names = {};
                    users.forEach((u) => { names[u._id] = u.user_name; });
                    setUsernames(names);
                }
            })
            .catch(() => {});

        return () => abortController.abort();
    }, []);

    if (error) return <p>{error}</p>;

    return (
        <div className="feed">

            {auth.isAuthenticated()?(
                <button onclick={createPost()}>
                    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                        <path d="M3 21l3.5-.8L19.2 7.5a1.6 1.6 0 000-2.3l-.4-.4a1.6 1.6 0 00-2.3 0L3.8 17.5 3 21z"
                              fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                        <path d="M15 6.5l2.5 2.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                </button>
            ):(
            <div>log in to make posts</div>
            )}
            {posts.map((item) => (
                <article className="post-card" key={item._id}>
                    <div className="post-header">
                        <div>
                            <h2 className="post-title">{item.post_title}</h2>
                            <p className="post-username">{usernames[item.user_id] || ''}</p>
                        </div>

                        {currentUserId === item.user_id?(
                            <button onclick={updatePost(item._id)}>
                                <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                                    <path d="M3 21l3.5-.8L19.2 7.5a1.6 1.6 0 000-2.3l-.4-.4a1.6 1.6 0 00-2.3 0L3.8 17.5 3 21z"
                                          fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                                    <path d="M15 6.5l2.5 2.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                                </svg>
                            </button>
                        ):(<div/>)}
                    </div>

                    <p className="post-summary">
                        {item.waterNeededValue}{item.waterNeededUnit} of water steeped for {formatSteep(item.steep_in_seconds)}
                    </p>

                    <div className="post-ingredients">
                        <h3>ingredients</h3>
                        <ul>
                            {item.ingredients.map((ingredient, index) => (
                                <li key={index}>{formatIngredient(ingredient)}</li>
                            ))}
                        </ul>
                    </div>
                </article>
            ))}

            {posts.length === 0 && <p>No posts yet.</p>}
        </div>
    );
}
