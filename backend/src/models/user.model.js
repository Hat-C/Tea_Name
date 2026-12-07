import mongoose, { Schema } from "mongoose"

const userSchema = new Schema(
    {
        user_name: {
            type: String,
            required: "Username cannot be blank",
            unique: true,
            trim: true,
            minLength: 1,
            maxLength: 255
        },
        hashed_password: {
            type: String
        },
        salt: String
    },
    {timestamps: true}
);
import crypto from 'crypto';
userSchema.virtual('password').set(
    function(password) { 
        this._password = password;
        this.salt = this.makeSalt();
        this.hashed_password = this.encryptPassword(password);
    }
).get(
    function() { return this._password; }
);

userSchema.path('hashed_password').validate(function(v) {
    if (this._password && this._password.length < 6) {
        this.invalidate('password', 'Password must be at least 6 characters.'); 
    } if (this.isNew && !this._password) {
        this.invalidate('password', 'Password is required');
    }
}, null);
userSchema.methods = {
    authenticate(plainText) {
        console.log("called with methods");
        return this.encryptPassword(plainText) === this.hashed_password
    },
    encryptPassword: function(password) {
        if(!password) { return ''; }
        try {
            return crypto.createHmac('sha1',this.salt).update(password).digest('hex') 
        } catch (err) {
            return ''
        }
    },
    makeSalt: function() {
        return Math.round((new Date().valueOf()*Math.random()))+'';
    }
}
userSchema.authenticate = function (plainText) {
    console.log("called with base");
    return this.encryptPassword(plainText) === this.hashed_password
}

export default mongoose.model("User",userSchema);