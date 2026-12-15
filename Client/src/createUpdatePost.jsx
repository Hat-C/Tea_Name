import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { create, read, update, remove } from '../lib/api-post.js';
import auth from '../lib/Auth-helper.js';

// These lists match the allowed values in backend/src/models/posts.model.js
const WATER_UNITS = ['ml', 'l', 'fl oz', 'gi', 'pi', 'qt', 'gal'];
const INGREDIENT_UNITS = ['item', 'stick', 'mg', 'g', 'kg', 'ml', 'l', 'kl', 'fl oz', 'gi', 'pi', 'qt', 'gal'];

const blankIngredient = () => ({ ingredient_name: '', measure_numeric: '', measure_unit: 'item' });

// /postEdit        -> create a new post
// /postEdit/:postId -> edit (or delete) an existing post
export default function PostEdit() {
    const navigate = useNavigate();
    const { postId } = useParams();
    const session = auth.isAuthenticated(); // { token, user: { _id, user_name } } or false

    const [title, setTitle] = useState('');
    const [waterValue, setWaterValue] = useState('');
    const [waterUnit, setWaterUnit] = useState('ml');
    const [minutes, setMinutes] = useState('');
    const [seconds, setSeconds] = useState('');
    const [ingredients, setIngredients] = useState([blankIngredient()]);
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    // When editing, load the existing post into the form
    useEffect(() => {
        if (!postId || !session) return;
        const abortController = new AbortController();
        read({ postId }, { t: session.token }, abortController.signal)
            .then((data) => {
                if (data?.error) {
                    setError(data.error);
                    return;
                }
                setTitle(data.post_title || '');
                setWaterValue(data.waterNeededValue ?? '');
                setWaterUnit(data.waterNeededUnit || 'ml');
                setMinutes(Math.floor((data.steep_in_seconds || 0) / 60));
                setSeconds((data.steep_in_seconds || 0) % 60);
                setIngredients(data.ingredients?.length ? data.ingredients : [blankIngredient()]);
            })
            .catch((err) => {
                if (err.name !== 'AbortError') setError('Could not load this post.');
            });
        return () => abortController.abort();
    }, [postId]);

    if (!session) {
        return (
            <div>
                <p>You need to be signed in to write a post.</p>
                <Link to="/sign">Go to sign in</Link>
            </div>
        );
    }

    const changeIngredient = (index, field, value) => {
        setIngredients((list) => list.map((item, i) => (i === index ? { ...item, [field]: value } : item)));
    };
    const addIngredient = () => setIngredients((list) => [...list, blankIngredient()]);
    const removeIngredient = (index) => setIngredients((list) => list.filter((_, i) => i !== index));

    const handleSave = async (event) => {
        event.preventDefault();
        setError('');
        setBusy(true);
        const post = {
            user_id: session.user._id,
            post_title: title,
            waterNeededValue: Number(waterValue),
            waterNeededUnit: waterUnit,
            steep_in_seconds: (Number(minutes) || 0) * 60 + (Number(seconds) || 0),
            ingredients: ingredients
                .filter((i) => i.ingredient_name.trim() !== '')
                .map((i) => ({
                    ingredient_name: i.ingredient_name.trim(),
                    measure_numeric: Number(i.measure_numeric),
                    measure_unit: i.measure_unit,
                })),
        };
        try {
            const data = postId
                ? await update({ postId }, { t: session.token }, post)
                : await create(post, { t: session.token });
            if (data?.error) setError(data.error);
            else navigate('/feed');
        } catch (err) {
            setError('Could not reach the server.');
        } finally {
            setBusy(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('Delete this post?')) return;
        setBusy(true);
        try {
            const data = await remove({ postId }, { t: session.token });
            if (data?.error) setError(data.error);
            else navigate('/feed');
        } catch (err) {
            setError('Could not reach the server.');
        } finally {
            setBusy(false);
        }
    };

    return (
        <form onSubmit={handleSave}>
            <h1>{postId ? 'Edit post' : 'New post'}</h1>

            <div>
                <label htmlFor="post_title">Title:</label>
                <input id="post_title" type="text" required maxLength={255}
                       value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>

            <div>
                <label htmlFor="water_value">Water:</label>
                <input id="water_value" type="number" min="0" step="any" required
                       value={waterValue} onChange={(e) => setWaterValue(e.target.value)} />
                <select value={waterUnit} onChange={(e) => setWaterUnit(e.target.value)}>
                    {WATER_UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
                </select>
            </div>

            <div>
                <p>Steep time</p>
                <label htmlFor="steep_min">Minutes:</label>
                <input id="steep_min" type="number" min="0"
                       value={minutes} onChange={(e) => setMinutes(e.target.value)} />
                <label htmlFor="steep_sec">Seconds:</label>
                <input id="steep_sec" type="number" min="0" max="59"
                       value={seconds} onChange={(e) => setSeconds(e.target.value)} />
            </div>

            <div>
                <p>Ingredients</p>
                {ingredients.map((item, index) => (
                    <div key={index}>
                        <input type="text" placeholder="ingredient" aria-label={`Ingredient ${index + 1} name`}
                               value={item.ingredient_name}
                               onChange={(e) => changeIngredient(index, 'ingredient_name', e.target.value)} />
                        <input type="number" min="0" step="any" placeholder="amount" aria-label={`Ingredient ${index + 1} amount`}
                               value={item.measure_numeric}
                               onChange={(e) => changeIngredient(index, 'measure_numeric', e.target.value)} />
                        <select aria-label={`Ingredient ${index + 1} unit`} value={item.measure_unit}
                                onChange={(e) => changeIngredient(index, 'measure_unit', e.target.value)}>
                            {INGREDIENT_UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
                        </select>
                        <button type="button" onClick={() => removeIngredient(index)}>Remove</button>
                    </div>
                ))}
                <button type="button" onClick={addIngredient}>Add ingredient</button>
            </div>

            {error && <p role="alert">{error}</p>}

            <button type="submit" disabled={busy}>{postId ? 'Save changes' : 'Create post'}</button>
            {postId && <button type="button" disabled={busy} onClick={handleDelete}>Delete post</button>}
            <Link to="/feed">Cancel</Link>
        </form>
    );
}
