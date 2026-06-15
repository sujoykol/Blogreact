const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    name: {

        type: String,

        required: true,

        trim: true

    },
    

    email: {

        type: String,

        required: true,

        unique: true,

        lowercase: true,

        trim: true

    },

    password: {

        type: String,

        required: true

    },

    role: {

        type: String,

        enum: [
            "superadmin",
            "admin",
            "editor",
            "user"
        ],

        default: "user"

    },
    favorites: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post"
    }
  ],

    status: {

        type: String,

        enum: [
            "active",
            "inactive"
        ],

        default: "active"

    },

    avatar: {

        type: String,

        default: "default.png"

    },

    phone: {

        type: String,

        default: ""

    },

    address: {

        type: String,

        default: ""

    },

    bio: {

        type: String,

        default: ""

    },

    lastLogin: {

        type: Date

    },

    emailVerified: {

        type: Boolean,

        default: false

    }

},


{

    timestamps: true

});

module.exports = mongoose.model(
    "User",
    userSchema
);