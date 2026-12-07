import Post from '../models/posts.model.js';

const getAllPostIds = async (req,res) => {
    try {
        let allIds = Post.find().select('_id');
        return res.status(200).json({message: "all Posts", data: {allIds}});
    } catch (err) {
        return res.status(500).json({message: "server error", error: err.message})
    }
}


import extend from "lodash/extend.js";

//user_id, created, updated, post_title,steep_in_seconds
const create = async (req, res) => {
    //const {_id, user_id, post_title, steep_in_seconds, waterNeededValue, waterNeededUnit, ingredients} = req.body;
    const post = new Post(req.body);
    try {
        await post.save();
        return res.status(200).json({message: "Successfully signed up!"});
    } catch (err) {
        return res.status(400).json({error: err.message});
    }
};

const list = async (req, res) => {
    try {
        let posts = await Post.find().select("_id user_id createdAt updatedAt post_title steep_in_seconds waterNeededValue waterNeededUnit ingredients");
        res.json(posts);
    } catch (err) {
        return res.status(400).json({error: errorHandler.getErrorMessage(err)});
    } 
};
 
const postByID = async (req, res, next, id) => {
    try {
        let post = await Post.findById(id).exec();
        if (!post) {
            return res.status(400).json({error: "post not found",});
        }
        req.profile = post;
        next();
    } catch (err) {
        return res.status(400).json({error: "Could not retrieve post"});
    }
}; 
 
const read = (req, res) => {
    return res.json(req.profile);
};
/* 
const update = async (req, res) => {
    try {
        let post = req.profile;
        post = extend(Post, req.body);
        post.updated = Date.now();
        await post.save();
        res.json(post);
    } catch (err) {
        return res.status(400).json({error: err.message});
    }
}; */
 
const update = async (req, res) => {
    try { 
        let post = req.profile;
        post = extend(post, req.body);
        post.updatedAt = Date.now();
        await post.save();
        res.json(post);
    } catch (err) {
        return res.status(400).json({error: err.message});
        //return res.status(400).json({error: errorHandler.getErrorMessage(err)});
    }
};


const remove = async (req, res) => {
    try {
        let post = req.profile;
        let deletedPost = await post.deleteOne();
        res.json(deletedPost);
    } catch (err) {
        return res.status(400).json({error: err.message});
    }
};
export default { create, postByID, read, list, remove, update }