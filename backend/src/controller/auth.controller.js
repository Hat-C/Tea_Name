//import User from './user.controller.js'
import User from '../models/user.model.js';
import jwt from 'jsonwebtoken';
import ENV from '../../env.js';
import expressjwt from "express-jwt";
//const { expressjwt: expressJwt } = require('express-jwt');
//const expressJWT = expressjwt;
const signin = async (req, res) => {
    try {
        //const username = req.body.username;
        let password = req.body.password;
        if(!password) {
            console.log("sign in: no password");
            return res.status(401).json({message: "no password entered"});
        }
        //const {user_name, password} = req.body;
        //.select("_id user_name hashed_password salt")
        //console.log(req.body.username);
        await User.findOne({user_name: req.body.username}).exec().then(
            user => {
                //console.log(user);
                //const {id, user_name, hashed_password, salt} = user;
                //console.log(id);
                if (!user.authenticate(req.body.password)) {
                    console.log("sign in: password not match");
                    return res.status(401).json({message: "invalid password"});
                } else {
                    //console.log(ENV.jwtSecret);
                    //let currentTime = new Date();
                    let currentTime = Date.now();
                    const token = jwt.sign({ _id: user._id, tokenCreated: currentTime }, ENV.jwtSecret);
                    res.cookie('t', token, {expire: currentTime + 20});
                    console.log("sign in: success!");
                    return res.json({token, user: {_id: user._id, user_name: user.user_name}});
                    //await User.findByIdAndUpdate(userId, {user_name: {username}, password: {password}});
                    //res.status(201).json({message: "user updated", user: {id: req.userId, username: req.username, passwordChanged: req.password!=null}});
                }
            }
        ).catch(
            error => {
                console.log("sign in: user not found");
                return res.status(400).json({error: "User not found A"});
            }
        );
        
        /*
        let user = await User.userByName({user_name: req.body.username });
        console.log(user);
        console.log("C");
        if(!user) {
            return res.status(400).json({message: "no username exists"});
        } else if (!password||!user.authenticate(req.body.password)) {
            return res.status(401).json({message: "invalid password"});
        } else {
            console.log("D");
            const token = jwt.sign({ _id: user._id }, jwtSecret);
            res.cookie('t', token, {expire: new Date() + 9999});
            return res.json({token, user: {_id: user._id, user_name: user.user_name}});
            //await User.findByIdAndUpdate(userId, {user_name: {username}, password: {password}});
            //res.status(201).json({message: "user updated", user: {id: req.userId, username: req.username, passwordChanged: req.password!=null}});
        }*/
    } catch (error) {
        res.status(500).json({message: "server error", error: error.message})
    }
}
const signout = (req, res) => {
    res.clearCookie("t");
    return res.status(200).json({message: "signed out"});
}
const requireSignin = expressjwt.expressjwt({secret: ENV.jwtSecret, userProperty: 'auth', algorithms: ["HS256"]})
const hasAuthorization_user = (req, res, next) => {
    //console.log("authorized:");
    //console.log(req.auth);
    //console.log(req.profile);
    const authorized = req.profile && req.auth && req.profile._id == req.auth._id;
    const timeout = req.auth.tokenCreated+ENV.token_timeout_ms < Date.now();
    //console.log(req.auth.tokenCreated+' VS '+Date.now());
    //console.log(req.auth.tokenCreated+10000<Date.now());
    if (!(authorized)) {
        return res.status(403).json({error: "User is not authorized"})
    } else if (timeout) {
         return res.status(403).json({error: "Token has timed out"})
    }
    next();
}
const hasAuthorization_post = (req, res, next) => {
    const authorized = req.profile && req.auth && req.profile.user_id == req.auth._id;
    const timeout = req.auth.tokenCreated+ENV.token_timeout_ms < Date.now();
    if (!(authorized)) {
        return res.status(403).json({error: "User is not authorized"})
    } else if (timeout) {
         return res.status(403).json({error: "Token has timed out"})
    }
    next();
}

export default { signin, signout, requireSignin, hasAuthorization_user, hasAuthorization_post}
//module.exports = {userLogIn};