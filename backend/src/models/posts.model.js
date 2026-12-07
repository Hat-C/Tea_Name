import mongoose, { Schema } from "mongoose"

/*if you think it would flow better feel free to change {user_id: Schema.Types.ObjectId} to {user_name: Schema.Types.String}*/
const postSchema = new Schema(
    {
        user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        post_title: {
            type: String,
            required: "no title set",
            trim: true,
            maxLength: 255
        },
        steep_in_seconds: {
            type: Number,
            required: true
        },
        waterNeededValue: {
            type: Number,
            required: "specify how much water used"
        },
        waterNeededUnit: {
            type: String,
            enum: {
                values: ['ml', 'l', 'fl oz', 'gi', 'pi', 'qt', 'gal'],
                message: '{VALUE} is not supported'
            },
            required: "specify the unit of measurement for water content"
        },
        ingredients: [{
            ingredient_name: {
                type: String,
                required: "ingredient needs a name",
            },
            measure_numeric: {
                type: Number,
                required: "ingredient needs a numeric value"
            },
            measure_unit: {
                type: String,
                enum: {
                    values: ['mg','g','kg','ml','l','kl','fl oz','gi','pi','qt','gal','stick','item'],
                    message: '{VALUE} is not supported'
                },
                required: "ingredient needs a specified unit"
            }
        }]
    },
    {timestamps: true}
);

export default mongoose.model("Post", postSchema);