const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  
  price: {
    type: Number,
    required: true,
  },
  discountPercentage: {
    type:Number,
    default:0
  },
  description:{
    type:String,
    default:0
  },
  category:{
    type: String,
    required:false
  },
  discount:{
    type: Number,
    
  }

  //{} TODO (Student): Add the missing fields based on the instructions.md
  // 1. description
  // 2. category
}, { timestamps: true });

module.exports = mongoose.model('Item', itemSchema);
