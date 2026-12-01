import { User } from '../models/user.model.js';

/*
200: ok
201: create
204: nothing return but fine

400: bad parameters
401: unauthorized
403: forbidden
404: does not exist
409: data conflict
500: server error
*/

/*
const createUser = async (req, res) => {
    try {
        const {username, password} = req.body;
        if(!username||!password) {
            return res.status(400).json({message: "missing fields"});
        } else if(User.findOne({user_name: {username} })) {
            return res.status(400).json({message: "username taken"});
        } else {
            const newUser = await User.create({
                user_name: {username},
                password: {password}
            });
            res.status(201).json({message: "user created", user: {id: newUser._id, username: newUser.user_name}});
        }
    } catch (err) {
        res.status(500).json({message: "server error", error: err.message})
    }
}

const updateUser = async (req,res) => {
    try {
        const {userId, username, password} = req.body;
        if(!User.findById(userId)) {
            return res.status(400).json({message: "no userId exists"});
        } else if (User.findOne({user_name: {username} })){
            return res.status(409).json({message: "username already in use"});
        } else {
            await User.findByIdAndUpdate(userId, {user_name: {username}, password: {password}});
            res.status(204).json({message: "user updated", user: {id: req.userId, username: req.username, passwordChanged: req.password!=null}});
        }
    } catch (err) {
        res.status(500).json({message: "server error", error: err.message})
    }
} */

const getAllUserIds = async (req,res) => {
    try {
        let allIds = User.find().select('_id');
        return res.status(200).json({message: "all users", data: {allIds}});
    } catch (err) {
        return res.status(500).json({message: "server error", error: err.message})
    }
}


//import extend from "lodash/extend.js";
const ld = require('lodash');
 
const createUser = async (req, res) => {
    const user = new User(req.body);
    try {
        await user.save();
        return res.status(200).json({message: "Successfully signed up!"});
    } catch (err) {
        return res.status(400).json({error: err.message});
    }
};

const listUsers = async (req, res) => {
    try {
        let users = await User.find().select("name updated created");
        res.json(users);
    } catch (err) {
        return res.status(400).json({error: errorHandler.getErrorMessage(err)});
    } 
};
 
const userByID = async (req, res, next, id) => {
    try {
        let user = await User.findById(id);
        if (!user) {
            return res.status(400).json({error: "User not found",});
        }
        req.profile = user;
        next();
    } catch (err) {
        return res.status(400).json({error: "Could not retrieve user"});
    }
}; 

const userByName = async (req, res, next, userName) => {
    try {
        let user = await User.find({user_name: userName});
        if (!user) {
            return res.status(400).json({error: "User not found",});
        }
        req.profile = user;
        next();
    } catch (err) {
        return res.status(400).json({error: "Could not retrieve user"});
    }
};
 
const readUser = (req, res) => {
    req.profile.hashed_password = undefined;
    req.profile.salt = undefined;
    return res.json(req. profile);
};
 
const updateUser = async (req, res) => {
    try {
        let user = req.profile;
        user = ld.extend(user, req.body);
        user.updated = Date.now();
        await user.save(); 
        user.hashed_password = undefined;
        user.salt = undefined;
        res.json(user);
    } catch (err) {
        return res.status(400).json({error: err.message});
    }
};

const removeUser = async (req, res) => {
    try {
        let user = req.profile;
        let deletedUser = await user.deleteOne();
        deletedUser.hashed_password = undefined;
        deletedUser.salt = undefined;
        res.json(deletedUser);
    } catch (err) {
        return res.status(400).json({error: err.message});
    }
};
export default { createUser, userByID, readUser, listUsers, removeUser, updateUser }


//module.exports = {userById, createUser, deleteUser};