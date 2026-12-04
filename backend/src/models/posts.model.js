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
        },
        waterNeededValue: {
            type: Number,
            required: "specify how much water used",
            unique: false
        },
        waterNeededUnit: {
            type: String,
            enum: {
                values: ['ml', 'l', 'fl oz', 'gi', 'pi', 'qt', 'gal'],
                message: '{VALUE} is not supported'
            },
            required: "specify the unit of measurement for water content",
            unique: false
        }
    }
);
postSchema.path('created').validate( function(v) {
    if (created>Date.now)
        { this.invalidate('created', 'creation date cannot be in the future') }
}, null);

export default mongoose.model("Post", postSchema);