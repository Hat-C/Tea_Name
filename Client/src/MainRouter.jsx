
import React from 'react';
import { Route, Routes } from 'react-router-dom';

import Login from './login.jsx';
import Layout from '../components/layout/Layout.jsx';
import Posts from './feed.jsx';
import PostEdit from './createUpdatePost.jsx';

const MainRouter = () => {
    return (
        <div>
            <Layout />

            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/feed" element={<Posts />} />
                <Route path="/postEdit" element={<PostEdit />} />
                <Route path="/postEdit/:postId" element={<PostEdit />} />
            </Routes>
        </div>
    );
};

export default MainRouter;

//Routes ^ these will redirect to each part of the page