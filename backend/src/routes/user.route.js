import {Router} from 'express';
import {createUser, userByID, readUser, listUsers, removeUser, updateUser} from '../controller/user.controller.js'
import {requireSignin, hasAuthorization} from '../controller/auth.controller.js'
const userRouter = Router();
userRouter.route('/api/users').get(listUsers).post(createUser);
userRouter.route('/').post(createUser);
userRouter.route('/api/users/:userId').get(requireSignin, readUser).put(requireSignin, hasAuthorization, updateUser).delete(requireSignin, hasAuthorization, removeUser)
userRouter.param('userId', userByID)
userRouter.route('/api/users/:userId').get(readUser)
userRouter.route('/api/users/:userId').put(updateUser)
userRouter.route('/api/users/:userId').delete(removeUser)
export default userRouter;