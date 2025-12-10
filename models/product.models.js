import mongoose, {Schema} from "mongoose";


const productSchema = new Schema({
    name: {type: String, required: true},
    price: {type: Number, required: [true, 'Price must be provided']},
    featured:{type: Boolean, default: false},
    rating:{type: Number, default: 0,required: [true, 'Rating must be provided']},
    company:{type: String,required: true, enum: {
        values: ['Apple', 'Samsung', 'Dell', 'Mi'],
        message: '{VALUE} is not supported' }}
    }
, {timestamps: true});

export const Product = mongoose.model('Product', productSchema);
