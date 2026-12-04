import mongoose, { Schema } from "mongoose"

const ingredientSchema = new Schema(
    {
        post_id: {
            type: { type: Schema.Types.ObjectId, ref: 'Post' },
            required: "parent post not specified for ingredient",
            unique: false
        },
        measure_numeric: {
            type: Double,
            required: "ingredient needs a numeric value",
            unique: false
        },
        measure_unit: {
            type: String,
            enum: {
                values: ['mg','g','kg','ml','l','kl','fl oz','gi','pi','qt','gal','stick','item'],
                message: '{VALUE} is not supported'
            },
            required: "ingredient needs a specified unit",
            unique: false
        },
        ingredient_name: {
            type: String,
            required: "ingredient needs a name",
            unique: false
        }
        
    }
);
ingredientSchema.index({ post_id: 1, ingredient_name: 1}, { unique: true });
/* post_id and ingredient_name should be a compound key*/

export default mongoose.model("Ingredient", ingredientSchema);