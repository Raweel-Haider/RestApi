import {Product} from '../models/product.models.js';

const listAllProducts = async (req, res) => {
  // Logic to get all products
  const mydata = await Product.find({});
  res.status(200).json(mydata);
}

const getAllProductsTesting = async (req, res) => {
  const {company, name, feature, sort, select} = req.query;
  const queryObject = {};

  // Build query object based on provided filters
  if (company) {
    queryObject.company = company;
  }
  if (name) {
    queryObject.name = {$regex: name, $options: 'i'};
  }
  if (feature) {
    queryObject.featured = feature === 'true' ? true : false;
  }
  let ApiData = Product.find(queryObject);

  // Apply sorting if provided
  if (sort) {
    const sortfix = sort.split(",").join(" ");
    ApiData = ApiData.sort(sortfix);
    console.log(sortfix);
  }
  // Apply field selection if provided
  if (select) {
    const selectfix = select.split(",").join(" ");
    ApiData = ApiData.select(selectfix);
  }

  // Apply pagination
  let page = Number(req.query.page) || 1;
  let limit = Number(req.query.limit) || 3;
  let skip = (page - 1) * limit;
  ApiData = ApiData.skip(skip).limit(limit);

  // Logic to get all products for testing
  console.log(queryObject)
  const myData = await ApiData;
  console.log(req.query)
  res.status(200).json({ myData, nbHits: myData.length });
}

export { listAllProducts, getAllProductsTesting };