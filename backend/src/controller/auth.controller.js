import User from './user.controller.js'
import jwt from 'jsonwebtoken'
import jwtSecret from '../../env.js'
import expressjwt from "express-jwt";
//const { expressjwt: expressJwt } = require('express-jwt');
//const expressJWT = expressjwt;
const signin = (req, res) => {
    try {
        //const username = req.body.username;
        let password = req.body.password;
        //const {user_name, password} = req.body;
        let user = User.userByName({user_name: req.body.username });
        //console.log(user);
        if(!user) {
            return res.status(400).json({message: "no username exists"});
        } else if (!password||!user.authenticate(req.body.password)) {
            return res.status(401).json({message: "invalid password"});
        } else {
            const token = jwt.sign({ _id: user._id }, jwtSecret);
            res.cookie('t', token, {expire: new Date() + 9999});
            return res.json({token, user: {_id: user._id, user_name: user.user_name}});
            //await User.findByIdAndUpdate(userId, {user_name: {username}, password: {password}});
            //res.status(201).json({message: "user updated", user: {id: req.userId, username: req.username, passwordChanged: req.password!=null}});
        }
    } catch (error) {
        res.status(500).json({message: "server error", error: error.message})
    }
}
const signout = (req, res) => {
    res.clearCookie("t");
    return res.status(200).json({message: "signed out"});
}
const requireSignin = expressjwt.expressjwt({secret: jwtSecret, userProperty: 'auth', algorithms: ["HS256"]})
const hasAuthorization = (req, res) => {
    const authorized = req.profile && req.auth && req.profile._id == req.auth._id;
    if (!(authorized)) {
        return res.status(403).json({error: "User is not authorized"})
    }
    next()
}

export default { signin, signout, requireSignin, hasAuthorization}
//module.exports = {userLogIn};