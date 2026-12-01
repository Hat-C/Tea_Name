import mongoose, { Schema } from "mongoose"

/*if you think it would flow better feel free to change {user_id: Schema.Types.ObjectId} to {user_name: Schema.Types.String}*/
const postSchema = new Schema(
    {
        user_id: {
            type: { type: Schema.Types.ObjectId, ref: 'User' },
            required: "no user specified",
            unique: true
        },
        created: {
            type: Date,
            default: Date.now
        },
        updated: Date.now,
        post_title: {
            type: String,
            required: "no title set",
            unique: false,
            trim: true,
            maxLength: 255
        },
        steep_in_seconds: {
            type: Number,
            required: true,
            unique: false
        }
    }
);
postSchema.path('created').validate( function(v) {
    if (created>Date.now)
        { this.invalidate('created', 'creation date cannot be in the future') }
}, null);

export const Post = mongoose.model("Post", postSchema);