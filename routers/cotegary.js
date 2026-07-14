import express from "express"
import Cotegory from "../models/cotegorySchame.js";

let router = express.Router();

router.post("/" , async (req, res) => {
    try{
        let {title} = await req.body;

        let cotegory = new Cotegory({title});

        await cotegory.save();

        res.status(201).send({cotegory, message: "Cotegory Created!"})
    }catch(err) {
        res.status(400).send(err.message);
    }
});

router.get("/", async (req, res) => {
    try{
        let filter = {};
        let { title} = await req.query;


        if(title) {
            filter.title = { $regex: title, $options: "i"};
        }

        let cotegory = await Cotegory.find(filter);

        res.status(200).send(cotegory);
    }catch(err){
        res.status(400).send(err.message)
    }

});

router.get("/:id", async (req, res) => {
    try{
        let { id } = await req.params;

        let cotegory = await Cotegory.findById(id);

        res.status(200).send(cotegory)
    } catch (err) {
        res.status(400).send(err.message)
    }
});



router.put("/:id", async (req, res) => {
    try{
        let{ title } = await req.body;
        let { id } = await req.params;

        let uCotegory = await Cotegory.findByIdAndUpdate(
            {
                _id: id,
            },
            {
                title,
            },
            {
                new: true,
            },
        )
        res.status(200).send({uCotegory, message: "Cotegory updated!"})
    }catch (err) {
        res.status(400).send(err.message);
    }
});


router.delete("/:id", async (req, res) => {
    try{
        let { id } = id.params;

        let dCotegory = await Cotegory.findByIdAndDelete({ _id: id})

        res.status(200).send({dCotegory, message: "Cotegory deleted!"})
    }catch(err) {
        res.status(400).send(err.message);
    }
})


export default router
