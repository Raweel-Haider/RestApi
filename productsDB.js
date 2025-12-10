import connectDB from "./db/connet.js";
import {Product} from "./models/product.models.js";
import fs from 'fs/promises';
import dotenv from "dotenv";
dotenv.config({'path': './.env'});


// Read products from JSON file
const productjson = JSON.parse(
    await fs.readFile('./products.json', 'utf-8')
);


const start = async () => {
    try {
        await connectDB();
        console.log('Connected to DB');
        await Product.deleteMany();
        console.log('Products deleted');

        await Product.create(productjson);
        // await Product.create([
        //     {name: 'iPhone 13', price: 999, feature: true, rating: 4.5, company: 'Apple'},
        //     {name: 'Galaxy S21', price: 799, feature: false, rating: 4.3, company: 'Samsung'},
        //     {name: 'Dell XPS 13', price: 1199, feature: true, rating: 4.7, company: 'Dell'},
        //     {name: 'Mi 11', price: 699, feature: false, rating: 4.2, company: 'Mi'}
        // ]);
        console.log('Products added');
        process.exit(0);
    } catch (error) {
        console.log("error in connection")
        console.error(error);
        process.exit(1);
    }
};

start();