import connectDB from "./config/databaseConnect.js";
import User from "./models/user.model.js";
import Post from "./models/posts.model.js";
import Ingredient from "./models/ingredients.model.js";

async function grabFromUserDatabase(queryObject) {
    const query = await User.find(queryObject);
    return query;
}

async function grabFromUserDatabase(queryObject, columnsString) {
    const query = await User.find(queryObject,columnsString);
    return query;
}

async function grabUserById(objectId) {
    return User.findById(objectId).exec();
    //User.where('_id').equals(objectId)
}

async function grabAllUserIds() {
    return User.find({}).select('_id').exec();
}
async function grabAllPostIds() {
    return Post.find({}).select('_id').exec();
}

async function checkUserIdExist(objectId) {
    User.findById(objectId, function (err) {
        return !err;
    });
}

async function getColumn(databaseName, columnName) {


}

async function Users_Create_Update(objectInformation) {
    if(checkUserIdExist(objectInformation._id)) {
        User.findByIdAndUpdate(objectInformation._id,objectInformation);
    } else {
        User.create(objectInformation);
    }
}

async function changeUserId(oldId, newId) {
    if(!checkUserIdExist(oldId)) {
        console.log("entity does not exist");
    } else if(checkUserIdExist(newId)) {
       console.log("entity already with that id exists");
    } else {
        User.findByIdAndUpdate(oldId, {_id: {newId} });
    }
}

module.exports = {grabFromUserDatabase, grabAllUserIds, grabUserById, checkUserIdExist, Users_Create_Update};