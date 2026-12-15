
import React from 'react';
import { Route, Routes } from 'react-router-dom';

import Listing from './listing.jsx';
import Login from './login.jsx';
import Layout from '../components/layout/Layout.jsx';
import Feed from './feed.jsx';

const MainRouter = () => {
    return (
        <div>
            <Layout />

            <Routes>
                <Route path="/listing" element={<Listing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/feed" element={<Feed />} />
            </Routes>
        </div>
    );
};

export default MainRouter;

//Routes ^ these will redirect to each part of the page