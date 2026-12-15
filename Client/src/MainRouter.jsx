
import React from 'react';
import { Route, Routes } from 'react-router-dom';

import Sign from './login.jsx';
import Layout from '../components/layout/Layout.jsx';
import Feed from './feed.jsx';
import PostEdit from './createUpdatePost.jsx';

const MainRouter = () => {
    return (
        <div>
            <Layout />

            <Routes>
                <Route path="/sign" element={<Sign />} />
                <Route path="/feed" element={<Feed />} />
                <Route path="/postEdit" element={<PostEdit />} />
                <Route path="/postEdit/:postId" element={<PostEdit />} />
            </Routes>
        </div>
    );
};

export default MainRouter;

//Routes ^ these will redirect to each part of the page