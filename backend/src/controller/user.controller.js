import User from '../models/user.model.js';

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


import extend from 'lodash';
//const ld = require('lodash');
 
const create = async (req, res) => {
    const {user_name, password} = req.body;
    const user = new User(req.body);
    try {
        await user.save();
        return res.status(200).json({message: "Successfully signed up!"});
    } catch (err) {
        return res.status(400).json({error: err.message});
    }
};

const list = async (req, res) => {
    try {
        let users = await User.find().select("_id user_name hashed_password salt");
        res.json(users);
    } catch (err) {
        return res.status(400).json({error: errorHandler.getErrorMessage(err)});
    } 
};
 
const userByID = async (req, res, next, id) => {
    try {
        let user = await User.findById(id).exec();
        if (!user) {
            return res.status(404).json({error: "User not found"});
        }
        req.profile = user;
        next();
    } catch (err) {
        return res.status(400).json({error: "Could not retrieve user"});
    }
}; 

const userByName = async (req, res) => { //this is called by other functions not postman
    console.log("userByName: A");
        await User.findOne(
            {user_name: req.user_name}
        ).select("_id user_name hashed_password salt").exec().then(
            data => {
                console.log("userByName: success")
                console.log(data);
                return data.profile;
            }
        ).catch(
            error => {
                console.log("userByName: failure")
                //console.log("ERROR FINDING USER");
                return res.status(400).json({error: "User not found A"});
            }
        );
        /*
    try {
        
    } catch (err) {
        console.log(err);
        return res.status(400).json({error: "Could not retrieve user"});
    } */
};
 
const read = (req, res) => {
    console.log(req.profile);
    req.profile.hashed_password = undefined;
    req.profile.salt = undefined;
    return res.json(req. profile);
};
 
const update = async (req, res) => {
    try {
        let user = req.profile;
        user = extend(user, req.body);
        user.updated = Date.now();
        await user.save(); 
        user.hashed_password = undefined;
        user.salt = undefined;
        res.json(user);
    } catch (err) {
        return res.status(400).json({error: err.message});
    }
};

/*
const remove = async (req, res, next, id) => {
    try {
        //let user = req.profile;

        let user = await User.findById(id).exec();
        if (!user) { return res.status(404).json({error: "User not found"}); }
        let deletedUser = await user.deleteOne();
        deletedUser.hashed_password = undefined;
        deletedUser.salt = undefined;
        res.json(deletedUser);
        next();        
    } catch (err) {
        return res.status(400).json({error: err.message});
    }
}; */

const remove = async (req, res) => {
    try {
        console.log("remove: A");
        let user = req.profile;
        console.log("remove: B");
        let deletedUser = await user.deleteOne();
        console.log("remove: C");
        deletedUser.hashed_password = undefined;
        console.log("remove: D");
        deletedUser.salt = undefined;
        console.log("remove: E");
        res.json(deletedUser);
    } catch (err) {
        return res.status(400).json({ error: errorHandler.getErrorMessage(err), });
    }
}

export default {create, userByID, userByName, read, list, remove, update};


//module.exports = {userById, createUser, deleteUser};