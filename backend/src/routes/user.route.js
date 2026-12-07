import express from 'express';
import UserController from '../controller/user.controller.js'
import authController from '../controller/auth.controller.js'
const userRouter = express.Router();
userRouter.route('/api/users').post(UserController.create);
userRouter.route('/api/users').get(UserController.list);
userRouter.route('/api/users/:userId').get(authController.requireSignin, UserController.read).put(authController.requireSignin, authController.hasAuthorization_user, UserController.update).delete(authController.requireSignin, authController.hasAuthorization_user, UserController.remove);
userRouter.param('userId', UserController.userByID);
//userRouter.route('/api/users/dev/:userId').get(UserController.read)
//userRouter.route('/api/users/dev/:userId').put(UserController.update)
//userRouter.route('/api/users/dev/:userId').delete(UserController.remove)
export default userRouter;
//userRouter.param('username', UserController.userByName)