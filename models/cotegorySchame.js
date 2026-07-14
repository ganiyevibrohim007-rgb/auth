import mongoose from "mongoose";

let CotegorySchame = mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
});

let Cotegory = mongoose.model("Cotegorys", CotegorySchame);

export default Cotegory;