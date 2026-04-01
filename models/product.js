import mongoose from "mongoose";

//create schema : schema = blueprint of your data
const productSchema = new mongoose.Schema(
  {
    productId :{
      type : String,
      unique : true,
      required : true
    },
    name : {
      type : String,
      required : true
    },
    altNames : {
      type : [String],
      required : true,
      default : []
    },
    description : {
      type : String,
      required : true
    },
    price : {
      type : Number,
      required : true
    },
    labelledPrice : {
      type : Number,
      required : true
    },
    images : {
      type : [String],
      required : true,
      default : ["/default.profile.png", "/default.profile.png", "/default.profile.png"]
    },
    isAvailable : {
      type : Boolean,
      required : true,
      default : true
    },
    category : {
      type : String,
      required : false
    },
    stock : {
      type : Number,
      required : true,
      default : 0
    },
    brand : {
      type : String,
      required : false
    },
    model : {
      type : String,
      required : false
    }
  }
)

//create model : Models are treated like classes
const Product = mongoose.model("product", productSchema)
export default Product

//schema is the blueprint for data structure and validation
//model is the functional interface used to interact with the database based on that blueprint