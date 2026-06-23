import express from "express";
import {
    addProduct,
    filterProducts,
    getBestSellers,
    getByCategory,
    getProduct,
    getProducts,
    getTopRated,
    listOfProducts,
    searchProducts,
} from "../controllers/productControllers.js";

const router = express.Router();


router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "API is working",
  });
});


//Added missing route to get all products
// Without this, localhost:5000/api/products was returning nothing
router.get("/products", getProducts);

// Route to get a single product by id
router.get("/product/:id", getProduct);

// Route to add a product
router.post("/product", addProduct);

// Route to send products based on men, women and kid
router.get("/category/:category", getByCategory);

// Route to get top rated products
router.get("/filter/topRated", getTopRated);

// Route to get best sellers
router.get("/filter/bestSellers", getBestSellers);

// Search route was using a dummy handler — now calls the real searchProducts controller
// Before: returned only { success: true, query: req.query.q } without hitting the DB
router.get("/products/search", searchProducts);

// Route to filter products
// products/filterBy must be defined BEFORE /products/:list
// so Express doesn't treat "filterBy" as a :list param
router.get("/products/filterBy", filterProducts);

// Route to get list of products by comma-separated IDs
router.get("/products/:list", listOfProducts);


router.get("/hello", (req, res) => {
  res.send("Hello Route");
});

export default router;