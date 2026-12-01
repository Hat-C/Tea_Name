import { Post } from '../models/posts.model.js';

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
const createPost = async (req, res) => {
    let post = new Post(req.body);
    try {
        await post.save();
        return res.status(200).json({message: "Successfully signed up!"});
    } catch (err) {
        return res.status(400).json({error: err.message});
    }
};

const listPosts = async (req, res) => {
    try {
        let posts = await Post.find().select("post_title created updated steep_in_seconds");
        res.json(posts);
    } catch (err) {
        return res.status(400).json({error: errorHandler.getErrorMessage(err)});
    } 
};
 
const PostByID = async (req, res, next, id) => {
    try {
        let post = await Post.findById(id);
        if (!post) {
            return res.status(400).json({error: "post not found",});
        }
        req.profile = post;
        next();
    } catch (err) {
        return res.status(400).json({error: "Could not retrieve post"});
    }
}; 

const PostByName = async (req, res, next, PostName) => {
    try {
        let post = await Post.find({Post_name: PostName});
        if (!Post) {
            return res.status(400).json({error: "Post not found",});
        }
        req.profile = Post;
        next();
    } catch (err) {
        return res.status(400).json({error: "Could not retrieve Post"});
    }
};
 
const readPost = (req, res) => {
    req.profile.hashed_password = undefined;
    req.profile.salt = undefined;
    return res.json(req. profile);
};
 
const updatePost = async (req, res) => {
    try {
        let post = req.profile;
        post = extend(Post, req.body);
        post.updated = Date.now();
        await post.save(); 
        post.hashed_password = undefined;
        post.salt = undefined;
        res.json(post);
    } catch (err) {
        return res.status(400).json({error: err.message});
    }
};

const removePost = async (req, res) => {
    try {
        let post = req.profile;
        let deletedPost = await post.deleteOne();
        deletedPost.hashed_password = undefined;
        deletedPost.salt = undefined;
        res.json(deletedPost);
    } catch (err) {
        return res.status(400).json({error: err.message});
    }
};
export default { createPost, PostByID, readPost, listPosts, removePost, updatePost }