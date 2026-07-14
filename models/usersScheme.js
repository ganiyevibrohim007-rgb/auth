import mongoose from "mongoose";

let usersSchame = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },

    email: {
        type: String,
        required: true,
    },
    age: {
        type: Number,
        required: true,
    },
    userName: String,
})

let User = mongoose.model("Users", usersSchame);

export default User