import React, { useState, useEffect } from 'react';
import { update, read, remove } from "../lib/api-post.js";
import { Navigate, useLocation, useNavigate } from 'react-router-dom';


export default function PostsSetter() {
//HOPEFULLY this dispatcher only changes the one OBJECT field, still needs a method to set all the INPUT at once when the original values are read for UPDATING a post
    const navigate = useNavigate();

    const [postExistedBefore, setPostExistedBefore] = useState();
    const [postObject, dispatchPostData] = useReducer(postUpdater);
    const { postId } = useParams();


    const deletePost = () => {
        const abortController = new AbortController();
        const { signal } = abortController;

        remove(signal)
            .then((data) => {
                if (data?.error) setError(data.error);
                else Navigate('/feed');
            })
            .catch((err) => {
                if (err.name !== 'AbortError') setError('Could not delete post.');
            });
    }

    const finalizePost = () => {
        const abortController = new AbortController();
        const { signal } = abortController;

        update({ post_title, steep_in_seconds, waterNeededValue, waterNeededUnit, ingredients }, { t: jwt.token}, postObject).then((data) => {
            if (data?.error) {
                setValues((prev) => ({ ...prev, error: data.error }));
            } else {
                setValues((prev) => ({ ...prev,post_title: data._id, NavigateToProfile: true, }));
            }
        });

        update(signal)
            .then((data) => {
                if (data?.error) setError(data.error);
                else Navigate('/feed');
            })
            .catch((err) => {
                if (err.name !== 'AbortError') setError('Could not delete post.');
            });
    }
    
    const postUpdater = (state, action) => {
        console.log(action);
        if(action.setAll!=null&&action.setAll) {
            return action.postData;
        } else {
            let borrow = postData;
            switch(action.field) {
                case "title":
                    borrow.post_title = action.newValue;
                    break;
                case "steep_time":
                    borrow.steep_in_seconds = action.newValue;
                    break;
                case "water_needed_value":
                    borrow.waterNeededValue = action.newValue;
                    break;
                case "water_needed_unit":
                    borrow.waterNeededUnit = action.newValue;
                    break;
                case "ingredients":
                    borrow.ingredients = action.newValue;
                    break;
            }
            return borrow;
        }
        
    };
    
    useEffect(() => {
        const abortController = new AbortController();
        const { signal } = abortController;

        read(signal)
            .then((data) => {
                if (data?.error) setError(data.error);
                else dispatchPostData({setAll: true, postData: data});
            })
            .catch((err) => {
                if (err.name !== 'AbortError') setError('Could not load posts.');
            });
        return () => abortController.abort();
    }, []);

    const ingredientSetter = (state, action) => {
        console.log(action);
        let borrow = ingredientDivs;
        switch(action.field) {
            case "name":
                borrow[action.index].ingredient_name = action.newValue;
                break;
            case "measure":
                borrow[action.index].ingredient_value = action.newValue;
                break;
            case "unit":
                borrow[action.index].ingredient_unit = action.newValue;
                break;
            case "remove":
                borrow.splice(action.index, 1);
                break;
            case "add":
                borrow.push(action.newValue);
                break;
        }
        dispatchPostData({field: "ingredients", newValue: borrow});
        return borrow;
    };

    const [ingredientFields, dispatchIngredients] = useReducer(ingredientSetter, []);
    const [postTitle, setPostTile] = useState();

    return (
        <div>
            <input type="textfield" id="post_title" name="post_title" required/>
            <input type="number" id="water_value" name="water_value" required/>
            <select id="water_unit" name="water_unit">
                <optgroup label="metric">
                    <option>ml</option>
                    <option>l</option>
                    <option>kl</option>
                </optgroup>
                <optgroup label="imperial">
                    <option>fl oz</option>
                    <option>gi</option>
                    <option>pi</option>
                    <option>qt</option>
                    <option>gal</option>
                </optgroup>
            </select>
            <div>
                <p>steep time</p>
                <p>minutes: <input type="number"/></p>
                <p>seconds: <input type="number"/></p>
            </div>
            <div>
                {ingredientDivs.map((item, ind) => (
                    <div>
                        <button onClick={dispatchIngredients({index: ind, field: "name"})}>delete</button>
                        <label for="ingredient_name_{ind}">ingredient:</label>
                        <input type="textfield" name="ingredient_name_{ind}" onChange={e => dispatchIngredients({index: ind, field: "name", newValue: e.currentTarget.getValue()})} value={ingredientFields[ind].ingredient_name}/>
                        <label for="ingredient_value_{ind}">ingredient:</label>
                        <input type="number" name="ingredient_value_{ind}" onChange={e => dispatchIngredients({index: ind, field: "measue", newValue: e.currentTarget.getValue()})} value={ingredientFields[ind].ingredient_value}/>
                        <label for="ingredient_unit_{ind}">ingredient:</label>
                        <select name="ingredient_unit_{ind}" onChange={e => dispatchIngredients({index: ind, field: "unit", newValue: e.currentTarget.getValue()})} value={ingredientFields[ind].ingredient_unit}>
                            <optgroup label="physical">
                                <option selected default>item</option>
                                <option>stick</option>
                            </optgroup>
                            <optgroup label="liquid">
                                <optgroup label="metric">
                                    <option>ml</option>
                                    <option>l</option>
                                    <option>kl</option>
                                </optgroup>
                                <optgroup label="imperial">
                                    <option>fl oz</option>
                                    <option>gi</option>
                                    <option>pi</option>
                                    <option>qt</option>
                                    <option>gal</option>
                                </optgroup>
                            </optgroup>
                            <optgroup label="weight">
                                <optgroup label="metric">
                                    <option>mg</option>
                                    <option>g</option>
                                    <option>kg</option>
                                </optgroup>
                                <optgroup label="imperial">
                                </optgroup>
                            </optgroup>
                        </select>
                    </div>
                ))}
                <button onClick={dispatchIngredients({field: "add", newValue: {ingredient_name: "", ingredient_value: "", ingredient_unit: ""}})}>Add Ingredient</button>
            </div>
            <button>{postExistedBefore?"update":"create"}</button>
        </div>
    );
}