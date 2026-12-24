const express = require("express");

const app = express();

const PORT = 3000;

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

const products = [
    {
        id: 1,
        name: "Laptop",
        price: 1000,
        category: "electronics"
    },
    {
        id: 2,
        name: "Phone",
        price: 500,
        category: "electronics"
    },
    {
        id: 3,
        name: "Book",
        price: 20,
        category: "education"
    },
    {
        id: 4,
        name: "Chair",
        price: 80,
        category: "furniture"
    },
    {
        id: 5,
        name: "Keyboard",
        price: 50,
        category: "electronics"
    }
];


app.get("/", (req, res) => {
    res.json({ message: "Welcome to Products API!" });
});

function validateId(req, res, next) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "ID must be a positive integer"
        });
    }

    next();
}

app.get("/products", (req, res) => {

    const category = req.query.category;

    if (category) {
        const filteredProducts = products.filter(
            product => product.category === category
        );

        res.json(filteredProducts);

    } else {
        res.json(products);
    }

});

app.get("/products/:id", validateId, (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});