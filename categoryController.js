const asyncHandler = require("express-async-handler");
const Category = require("../models/CategoryModel.js");

// create category
//
//
//
const createCategory = asyncHandler(async (req, res) => {
  try {
    const { name } = req.body;

    const category = new Category({ name });
    await category.save();

    res.status(201).json(category);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// get all category 
//  method : Get 
// route : /categories/all
// @access: public 
const getAllcategory = asyncHandler(async (req,res) =>{
    try{
        const categories = await Category.find()

            res.json(categories)
        
    }catch (err){
        res.status(400).json({message: err.message})
    }
})

// get one category 
//  method : Get 
// route : /categories/:id
// @access: PRIWE admine 

const getOneCategory = asyncHandler(async (req,res) =>{
    try{
        const category = await Category.findById(req.params.id)
        if(!category){
            return  res.status(404).json({message:"Category not found"})
        }

        res.json(category)
        
    }catch (err){
        res.status(400).json({message: err.message})
    }
})
// get one category 
//  method : Get 
// route : /categories/:id
// @access: PRIWE admine 

const updateCategory = asyncHandler(async (req,res) =>{
    try{
        const {name} = req.body

        const category = await Category.findById(req.params.id)
        if(!category){
            return  res.status(404).json({message:"Category not found"})
        }

        category.name = name || category.name()
        const updateCategory = await category.save()

        res.json(updateCategory)
        
    }catch (err){
        res.status(400).json({message: err.message})
    }
})
// get one category 
//  method : Delete 
// route : /categories/:id
// @access: PRIWE admine 

const deleteCategory = asyncHandler(async (req,res) =>{
    try{
        const category = await Category.findById(req.params.id)
        if(!category){
            return  res.status(404).json({message:"Category not found"})
        }
        await Category.findByIdAndDelete(req.params.id)

        res.status(200).json({ id: req.params.id , message : "Category deleted successfully"})
        
    }catch (err){
        res.status(400).json({message: err.message})
    }
})

module.exports = { createCategory , getAllcategory ,getOneCategory ,updateCategory , deleteCategory};
