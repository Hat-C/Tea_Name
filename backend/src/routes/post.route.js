import express from 'express';
import PostController from '../controller/posts.controller.js'
import authController from '../controller/auth.controller.js'
import UserController from '../controller/user.controller.js'
const postRouter = express.Router();
postRouter.route('/api/posts').post(authController.requireSignin, PostController.create);
postRouter.route('/api/posts').get(PostController.list);
postRouter.param('postId', PostController.postByID)
//postRouter.param('userId', UserController.userByID);
postRouter.route('/api/posts/:postId').get(authController.requireSignin, authController.hasAuthorization_post, PostController.read);
postRouter.route('/api/posts/:postId').put(authController.requireSignin, authController.hasAuthorization_post, PostController.update).delete(authController.requireSignin, authController.hasAuthorization_post, PostController.remove);
postRouter.route('/api/posts/main/:postId').put(authController.requireSignin, authController.hasAuthorization_post, PostController.update)
//postRouter.route('/api/posts/ingredients/:postId').put(authController.requireSignin, authController.hasAuthorization, PostController.update)
export default postRouter;//authController.hasAuthorization_post