import React, { useState, useEffect } from 'react';
import { list } from '../lib/api-post.js';

function Tea() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const abortController = new AbortController();

        list(abortController.signal)
            .then((data) => {
                if (data?.error) {
                    setError(data.error);
                } else {
                    setPosts(data);
                }
            })
            .catch((err) => {
                if (err.name !== 'AbortError') {
                    setError('Could not load tea listings.');
                }
            })
            .finally(() => {
                if (!abortController.signal.aborted) {
                    setLoading(false);
                }
            });

        return () => abortController.abort();
    }, []);

    if (loading) {
        return <p>Loading tea listings...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div>
            <h1>Tea Collection</h1>

            <div className="tea-list">

                {posts.map((tea) => (
                    <div className="tea-card" key={tea._id}>

                        <h2>{tea.post_title}</h2>

                        <p>
                            Water: {tea.waterNeededValue}
                            {tea.waterNeededUnit}
                        </p>

                        <p>
                            Steep Time: {Math.floor(tea.steep_in_seconds / 60)}m
                            {' '}
                            {tea.steep_in_seconds % 60}s
                        </p>

                        <h3>Ingredients</h3>

                        {tea.ingredients.map((ingredient, index) => (
                            <p key={index}>
                                {ingredient.ingredient_name} - 
                                {' '}{ingredient.measure_numeric}
                                {' '}{ingredient.measure_unit}
                            </p>
                        ))}

                        <button>View Details</button>

                    </div>
                ))}

                {posts.length === 0 && (
                    <p>No tea listings found.</p>
                )}

            </div>
        </div>
    );
}

export default Tea;

