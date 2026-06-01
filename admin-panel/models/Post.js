const mongoose = require("mongoose");
const mongoosePaginate = require(
    "mongoose-paginate-v2"
);

const postSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    slug: String,

    description: String,

    image: String,
	
	featured: {

        type: Boolean,

        default: false

    },

    status: {
        type: String,
        enum: ["draft", "published"],
        default: "draft"
    },

    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category"
    },

    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

}, { timestamps: true });

postSchema.plugin(mongoosePaginate);
module.exports = mongoose.model(
    "Post",
    postSchema
);