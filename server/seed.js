import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Products from './models/productModel.js';

dotenv.config();

const sampleProducts = [
    {
        title: "Adidas Runner",
        brand: "Adidas",
        img: "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        sellPrice: 2000,
        mrp: "5000",
        discount: 60,
        category: "men",
        rating: 5,
        reviews: 10,
        orders: "150"
    },
    {
        title: "Nike Air Max",
        brand: "Nike",
        img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        sellPrice: 3000,
        mrp: "6000",
        discount: 50,
        category: "women",
        rating: 4.5,
        reviews: 20,
        orders: "200"
    },
    {
        title: "Skechers GoWalk",
        brand: "Skechers",
        img: "https://images.unsplash.com/photo-1556906781-9a412961d28c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        sellPrice: 2500,
        mrp: "4000",
        discount: 37,
        category: "adult",
        rating: 4,
        reviews: 15,
        orders: "100"
    },
    {
        title: "Puma Speed",
        brand: "Puma",
        img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        sellPrice: 1500,
        mrp: "3000",
        discount: 50,
        category: "men",
        rating: 3.5,
        reviews: 5,
        orders: "50"
    },
    {
        title: "Adidas Ultraboost",
        brand: "Adidas",
        img: "https://images.unsplash.com/photo-1587563871167-1ee9c731aef4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        sellPrice: 4500,
        mrp: "9000",
        discount: 50,
        category: "men",
        rating: 4.8,
        reviews: 45,
        orders: "300"
    },
    {
        title: "Nike Jordan",
        brand: "Nike",
        img: "https://images.unsplash.com/photo-1597045566677-8cf032ed48bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        sellPrice: 5500,
        mrp: "11000",
        discount: 50,
        category: "men",
        rating: 4.9,
        reviews: 120,
        orders: "500"
    },
    {
        title: "Skechers Arch Fit",
        brand: "Skechers",
        img: "https://via.placeholder.com/300",
        sellPrice: 3200,
        mrp: "4500",
        discount: 28,
        category: "women",
        rating: 4.2,
        reviews: 30,
        orders: "80"
    },
    {
        title: "Puma RS-X",
        brand: "Puma",
        img: "https://via.placeholder.com/300",
        sellPrice: 3800,
        mrp: "7000",
        discount: 45,
        category: "women",
        rating: 4.6,
        reviews: 60,
        orders: "120"
    }
];

const seedDB = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing in .env file");
        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to DB');

        // Clear existing data to avoid duplicates
        await Products.deleteMany({});
        console.log('Cleared old data');

        // Insert new data
        await Products.insertMany(sampleProducts);
        console.log('Data Seeded Successfully!');

        process.exit();
    } catch (err) {
        console.error('Error seeding database:', err.message);
        process.exit(1);
    }
};

seedDB();
