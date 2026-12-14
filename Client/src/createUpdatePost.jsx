import React, { useState, useEffect } from 'react';
import { create, update, read } from "../lib/api-post.js";


export default function PostsSetter() {
//HOPEFULLY this dispatcher only changes the one OBJECT field, still needs a method to set all the INPUT at once when the original values are read for UPDATING a post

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
        }
        return borrow;
    };

    const [ingredientFields, dispatchIngredients] = useReducer(PostsSetter, );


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
                        <button>delete</button>
                        <label for="ingredient_name_{ind}">ingredient:</label>
                        <input type="textfield" name="ingredient_name_{ind}" onChange={e => dispatchIngredients({index: ind,field: "name",newValue: e.currentTarget.getValue()})} value={ingredientFields[ind].ingredient_name}/>
                        <label for="ingredient_value_{ind}">ingredient:</label>
                        <input type="number" name="ingredient_value_{ind}" onChange={e => dispatchIngredients({index: ind,field: "measue",newValue: e.currentTarget.getValue()})} value={ingredientFields[ind].ingredient_value}/>
                        <label for="ingredient_unit_{ind}">ingredient:</label>
                        <select name="ingredient_unit_{ind}" onChange={e => dispatchIngredients({index: ind,field: "unit",newValue: e.currentTarget.getValue()})} value={ingredientFields[ind].ingredient_unit}>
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
            </div>
        </div>
    );
}