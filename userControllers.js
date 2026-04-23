const UserModel = require("../models/UserModel.js");
const bcryptjs = require("bcryptjs");
const asyncHandler = require("express-async-handler");
const { genereteToken } = require("../function/generateToken.js"); //@TODO

//USER REGISTRATION
//METOD: POST
//RENOUTE: /USERS/REGISTER
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body; //
  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Please fill all fields");
  }

  const userExists = await UserModel.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }
  const salt = await bcryptjs.genSalt(15);
  const hashedPassword = await bcryptjs.hash(password, salt);

  const user = await UserModel.create({
    userName: name,
    userEmail: email,
    password: hashedPassword,
    role: "simple",
  });
  if (user) {
    res.status(200).json({
      _id: user.id,
      userName: user.userName,
      userEmail: user.userEmail,
      role: user.role,
      token: genereteToken(user.id),
    });
  } else {
    res.status(400);
    throw new Error("User was not created, Invalid credentials");
  }
});

const loginUser = asyncHandler(async (reg, res) => {
  const { email, password } = reg.body;
  const user = await UserModel.findOne({ userEmail: email });
  if (user && (await bcryptjs.compare(password, user.password))) {
    res.json({
      _id: user.id,
      userName: user.userName,
      userEmail: user.userEmail,
      role: user.role,
      token: genereteToken(user.id),
    });
  } else {
    res.status(400);
    throw Error("invalid credentials");
  }
});


// get One user
// method: GET
// route: /users/user
// @access: PRIVATE (admin)
const getUser= asyncHandler(async (req,res) =>{
    res.status(200).json(req.user)
})


const getAllUsers=asyncHandler(
    async(req,res)=>{
        const users = await UserModel.aggregate([
            {
                $lookup:{
                    from: "dishes",
                    localField: "_id",
                    foreignField: "userID",
                    as: "dishes",
                },
            },
            {
                $match: {role:{$in:["admin" , "simple"]}},
            },
            {
                $unset:["password" , "createdAt" , "updatedAt", "_v"],
            },
        ])
        res.status(200).json(users)
    })
module.exports = { registerUser, loginUser , getUser , getAllUsers };
