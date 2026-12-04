import express from 'express';
import PostController from '../controller/post.controller.js'
import authController from '../controller/auth.controller.js'
const postRouter = express.Router();
postRouter.route('/api/posts').post(PostController.create);
postRouter.route('/api/posts').get(PostController.list);
postRouter.param('postId', PostController.postByID)
postRouter.route('/api/posts/:postId').put(authController.requireSignin, authController.hasAuthorization, PostController.update).delete(authController.requireSignin, authController.hasAuthorization, PostController.remove);
postRouter.route('/api/posts/:postId').get(UserController.read)
export default postRouter;