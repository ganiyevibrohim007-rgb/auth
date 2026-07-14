import express from "express"
import User from "../models/usersScheme.js"

let router = express.Router();


router.post("/", async (req, res) => {
    try{
        let {name, email, age, userName} = await req.body;

        let user = new User({name, email, age, userName});

        await user.save();

        res.status(201).send({user, message: "User created!"})
    }catch(err) {
        res.status(400).send(err.message)
    }
});

router.get("/", async (req, res) => {
    try{
        let {name, minPrice, maxPrice, limit, page} = await req.query;

        let skip = (page - 1) * limit;
        let filter = {};

        if(name) {
            filter.name = {$regex: name, $options: "i"};
        }
        if(minPrice || maxPrice) {
            filter.price ={}
            if(minPrice) filter.price.$gte = Number(minPrice);
            if(maxPrice) filter.price.$lte = Number(maxPrice);
        }
        let users = await User.find(filter).skip(skip).limit(limit);

        res.status(200).send(users)
    }catch(err) {
        res.status(400).send(err.message)
    }
});

router.get("/:id", async (req, res) => {
    try{
        let { id } = await req.params;

        let user = await User.findById(id);

        res.status(200).send(user)
    }catch(err) {
        res.status(400).send(err.message)
    }
});

router.put("/:id", async (req, res) => {
    try{
        let { user, email, age, userName } = await req.body
        let { id } = await req.params;

        let uUser = await User.findByIdAndUpdate(
            {
                _id: id,
            },
            {
                user,
                email,
                age,
                userName
            },
            {
                new: true,
            },
        )
        res.status(200).send({uUser, message: "Product update!"})
    }catch(err) {
        res.status(400).send(err.message)
    }
});

router.delete("/:id", async (req, res) => {
    try{
        let {id} = await req.params;

        let dUser = await User.findByIdAndDelete({_id: id})

        res.status(200).send({dUser, message: "Product deleted!"})
    }catch(err) {
        res.status(400).send(err.message)
    }
})


export default router