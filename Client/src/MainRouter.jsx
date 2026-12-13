
import React from 'react';
import { Route, Routes } from 'react-router-dom';

import Listing from './listing.jsx';
import Login from './login.jsx';
import Layout from '../components/layout/Layout.jsx';

const MainRouter = () => {
    return (
        <div>
            <Layout />

            <Routes>
                <Route path="/" element={<Listing />} />
                <Route path="/listing" element={<Listing />} />
                <Route path="/login" element={<Login />} />
            </Routes>
        </div>
    );
};

export default MainRouter;

//Routes ^ these will redirect to each part of the page