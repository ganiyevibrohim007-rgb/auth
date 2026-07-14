import express from "express"
import Product from "../models/productsSchame.js"

let router = express.Router();

router.post("/" , async (req, res) => {
    try{
        let {title, price, desc, cotegory} = await req.body;

        let product = new Product({title, price, desc, cotegory});

        await product.save();

        res.status(201).send({product, message: "Product Created!"})
    }catch(err) {
        res.status(400).send(err.message);
    }
});

router.get("/", async (req, res) => {
    try{
        let { title, minPrice, maxPrice, limit, page, cotegory} =  req.query;

        let products1 = await Product.find();
    
        
        let total = products1.length;
        console.log(total);
        

        let skip = (page - 1) * limit;
        let filter = {};

        if(title) {
            filter.title = { $regex: title, $options: "i"};
        }
        if(cotegory) {
            filter.cotegory = cotegory;
        }

        if(minPrice || maxPrice) {
            filter.price = {}

            if (minPrice) filter.price.$gte = Number(minPrice);
            if (maxPrice) filter.price.$lte = Number(maxPrice);
        }

        let products = await Product.find(filter).skip(skip).limit(limit).populate("cotegory");

        res.status(200).send({ products, total });
    }catch(err){
        res.status(400).send(err.message)
    }

});

router.get("/:id", async (req, res) => {
    try{
        let { id } =  req.params;

        let product = await Product.findById(id).populate("cotegory");

        res.status(200).send(product)
    } catch (err) {
        res.status(400).send(err.message)
    }
});



router.put("/:id", async (req, res) => {
    try{
        let{ title, price, desc, cotegory } =  req.body;
        console.log(req.body);
        
        let { id } =  req.params;

        let uProduct = await Product.findByIdAndUpdate(
            {
                _id: id,
            },
            {
                title,
                price,
                desc,
                cotegory
            },
            {
                new: true,
            },
        )
        res.status(200).send({uProduct, message: "Product updated!"})
    }catch (err) {
        res.status(400).send(err.message);
        console.log(err.message);
        
    }
});


router.delete("/:id", async (req, res) => {
    try{
        let { id } = req.params;

        let dProduct = await Product.findByIdAndDelete({ _id: id})

        res.status(200).send({dProduct, message: "Product deleted!"})
    }catch(err) {
        res.status(400).send(err.message);
    }
})


export default router
