import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Listing from './src/listing'
import Login from './src/login'
const MainRouter = () => {
    return (<div>
    <Layout/>
    <Routes>
    <Route exact path="/listing" element={<Listings />} />
    <Route exact path="/login" element={<Login />} />
    </Routes>
    </div>
    //Routes ^ these will redirect to each part of the page
    )
}
export default MainRouter