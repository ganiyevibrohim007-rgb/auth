import mongoose from "mongoose";

let productsShcame = mongoose.Schema({
    title: {
        type: String,
        required: true,
    },

    price: {
        type: Number,
        required: true,
    },

    desc: String,
    cotegory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Cotegorys",
        required: true,
    },
});

let Product = mongoose.model("Products", productsShcame);

export default Product