import express from 'express';
const router = express.Router();

import { listAllProducts, getAllProductsTesting } from "../controllers/products.js";

// Sample route to get all products
router.get('/', (req, res) => {
  res.json({ message: 'List of products' });
});


router.route("/products").get((listAllProducts))
router.route("/testing").get((getAllProductsTesting))

router.route("/error").get((req, res) => {
  throw new Error("This is a test error");
});

export default router;