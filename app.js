const express = require('express');

const app = express();

app.use(express.json());

let products = [];



// POST a new product
app.post('/products', (req, res) => {
    const newProduct = {
        id: Date.now(),
        name: req.body.name,
        price: req.body.price,
        size: req.body.size,
        quantity: req.body.quantity,
        shape: req.body.shape,
        manufacturingDate: req.body.manufacturingDate,
        expiryDate:req.body.expiryDate,
        colour: req.body.colour,
        description: req.body.description
    };

    products.push(newProduct);

    res.status(201).json({
        message: 'Product created successfully',
        product: newProduct
    });
});
// GET all products
app.get('/products', (req, res) => {
    res.status(200).json(products);
});
// to get a single product from all products
app.get('/products/:id', (req, res) => {
    const product = products.find(
        p => p.id === Number(req.params.id)
    );

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    res.status(200).json(product);
});
// to update the products(PUT)
app.put('/products/:id', (req, res) => {
    const product = products.find(
        p => p.id === Number(req.params.id)
    );

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    product.name = req.body.name;
    product.price = req.body.price;

    res.status(200).json({
        message: 'Product updated successfully',
        product: product
    });
});
// route to dele a product
app.delete('/products/:id', (req, res) => {
    const index = products.findIndex(
        p => p.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    products.splice(index, 1);

    res.status(200).json({
        message: 'Product deleted successfully'
    });
});

app.listen(30045, () => {
    console.log('Server is running on PORT 30045');
});
