import React from 'react';
import { useState, useReducer } from "react";
import {checkUserIdExist, grabAllUserIds, grabUserById, Users_Create_Update} from "./config/databaseValues.js";

export default function CRUDPage() {
    const validUserIds = ['sdth48','mf84jls'];
    const userIds = (<div></div>);
    const userForm_isCreate = true;

    const [userForm_id_text, currentUserId] = useState('');
    const [userForm_static_id, display_userId] = useState('');
    const [userForm_static_name, display_userName] = useState('');
    const [userForm_static_pass, display_userPass] = useState('');
    const [userForm_static_salt, display_userSalt] = useState('');
    //const [userForm_isUpdate, userForm_idExistsAlready] = useState(false);

    function getUserIdsSelectList() {
        return (grabAllUserIds).map(userId => <option>{userId}</option>);
    }

    function userIdSet_RD(userId) {
        display_userId(userId);
        const userValues = grabUserById(userId);
        display_userName(userValues.user_name);
        display_userPass(userValues.hashed_password);
        display_userSalt(userValues.salt);
    }

    function userForm_button_CU() {
        Users_Create_Update(userForm_id_text);
    }
    const userFormId_error = (
        <p>ID already in use</p>
    );

    const userForm_ID_handle = (state, action) => {
        console.log(action);
        if (action=="CREATE") {
            userForm_isCreate = true;
        } else {
            userForm_isCreate = false;
        }
    };

    const userFormContents = (state, action) => {
        console.log(action);
        if (action=="delete") {
            return;
        } else {
            return (<div>
                <label for="userForm-userID">user ID:</label>
		        <input type="number" id="userForm-userID" min="0"/>
            </div>);
        }
    };

    const [userFormCRUDid, dispatchUserId] = useReducer(userForm_ID_handle, );
    return (<div>
        <fieldset>
            <legend>user ids</legend>
            <ul>
            {(grabAllUserIds).map(userId => <li>{userId}</li>)}
            </ul>
        </fieldset>
        <fieldset id="userForm-CU">
            <legend>
                create/update user
            </legend>
            <label for="userForm-text_id">objectId:</label>
            <input type="textField" id="userForm-text_id" onChange={e => currentUserId(e.target.value)}/>
            <label for="userForm-text_name">username:</label>
            <input type="textField" id="userForm-text_name"/>
            <label for="userForm-text_pass">password:</label>
            <input type="textField" id="userForm-text_pass"/>
            <button onclick={Users_Create_Update(userForm_id_text)}>{checkUserIdExist(userForm_id_text)?'update':'create'}</button>
        </fieldset>
        <fieldset id="userForm-RD">
            <legend>
                read/delete user
            </legend>
            <label for="userForm-select_id">objectId:</label>
            <select id="userForm-select_id" onChange={e => userIdSet_RD(e.target.value)}>
                {getUserIdsSelectList()}
            </select>
            <p>username:{userForm_static_name}</p>
            <p>encoded_password: {userForm_static_pass}</p>
            <p>salt: {userForm_static_salt}</p>
            <button onclick="delete"></button>
        </fieldset>
        <fieldset id="postForm">
            <legend>
                create/update post
            </legend>
            <label for="postForm-text_id">objectId:</label>
            <input type="textField" id="postForm-text_id"/>
            <label for="postForm-text_user">user ID:</label>
            <input type="textField" id="postForm-text_user"/>
            <label for="postForm-text_title">title:</label>
            <input type="textField" id="postForm-text_title"/>
        </fieldset>
    </div>);
}