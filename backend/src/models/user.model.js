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
            type: String,
            required: "Password is required"
        },
        salt: String
    }
);


userSchema.virtual('password').set( function(password) {
    this._password = password
    this.salt = this.makeSalt();
    this.hashed_password = this.encryptPassword(password);
}).get(function() { return this._password})

userSchema.path('hashed_password').validate( function(v) {
    if (this._password && this._password.length < 6)
        { this.invalidate('password', 'Password must be at least 6 characters.') }
    if (this.isNew && !this._password)
        { this.invalidate('password', 'Password is required') }
}, null);

export const User = mongoose.model("User",userSchema);