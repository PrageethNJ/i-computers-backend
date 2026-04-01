import Product from "../models/product.js"

// Create a product
export async function createProduct(req,res){
  try {

    // Check whether a product with the same productId already exists
    const existingProduct = await Product.findOne({productId : req.body.productId});
    if(existingProduct != null){
      return res.status(400).json({message : "Product with this productId already exists"});
    }

    // Create a new product
    const product = new Product(req.body);

    // Save to database
    await product.save();

    // Send success response
    return res.status(201).json({message: "Product created successfully"});

  } catch (error) {

    // Handle unexpected errors
    return res.status(500).json({message : error.message});

  }  
}

// Read all products
export async function getAllProducts(req,res){
  try {

    // Fetch all products from the database
    const products = await Product.find();

    // Send the products as JSON response
    return res.json(products);

  } catch (error) {

    // Handle unexpected errors
    return res.status(500).json({message : error.message});

  }
}

// Delete product by productId (sent as URL parameter)
export async function deleteProduct(req,res) {
  try {

    // Find the product
    const product = await Product.findOne({productId : req.params.productId});

    // If not found, send 404
    if(product == null){
      return res.status(404).json({message : "Product not found"});
    }
    
    // Delete the product
    await Product.deleteOne({productId : req.params.productId});
    
    // Success response
    return res.status(200).json({message : "Product deleted successfully"});

  } catch (error) {
    
    // Handle unexpected errors
    return res.status(500).json({ message: error.message });

  }
}

// Update product details by productId (sent as URL parameter)
export async function updateProduct(req,res) {
  try {
    
    // Prevent updating productId
    if(req.body.productId != null){
      return res.status(400).json({message : "productId cannot be updated"});
    }

    // Update the product and return the updated document
    const updatedProduct = await Product.findOneAndUpdate(
      { productId: req.params.productId }, // filter
      req.body,                            // updates
      { returnDocument: 'after' }          // return the updated document. By default, findOneAndUpdate returns the original document before the update.
    );

    // If product not found
    if (!updatedProduct) {
      return res.status(404).json({message : "Product not found"});
    }

    // Success response
    return res.status(200).json({ 
      message : "Product updated successfully",
      product : updatedProduct // send updated product back
    });

  } catch (error) {
    
    // Handle unexpected errors
    return res.status(500).json({ message : error.message });

  }
}

// Get product by productId
export async function getProductById(req,res) {
  try {

    // Find the product
    const product = await Product.findOne({productId : req.params.productId});
    
    // If product not found
    if(product == null){
      return res.status(404).json({message : "Product not found"});
    }

    // Return the product
    return res.status(200).json(product);
    
  } catch (error) {
    
    // Handle unexpected errors
    return res.status(500).json({ message : error.message });

  }
}


//CRUD : Create, Retrieve, Update, Delete