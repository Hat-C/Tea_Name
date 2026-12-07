import React, { useState, useEffect } from 'react';
import { list } from "../lib/api-post.js";

export default function Posts() {
    const [posts, setAllPosts] = useState([]);

    useEffect(() => {
        const abortController = new AbortController();
        const signal = abortController.signal;
        list(signal).then((data) => {
            if (data?.error) {
                console.log(data.error);
            } else {
                setAllPosts(data);
            }
        });
        return () => abortController.abort();
    }, []);

    return (
        <div>
            <List>
                {posts.map((item, indA) => (
                    <div>
                        <h1>{item.post_title}</h1>
                        <p>water: {item.waterNeededValue}{item.waterNeededUnit}, steep: {(item.steep_in_seconds-item.steep_in_seconds%60)/60}M {item.steep_in_seconds%60}S</p>
                        <div>
                            {item.ingredients.map((ingredient, indB) => (
                                <div>
                                    <p>{ingredient.ingredient_name}  |  {ingredient.measure_numeric} {ingredient.measure_unit}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </List>
        </div>
    );
}