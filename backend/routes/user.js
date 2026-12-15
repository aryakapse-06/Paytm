
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User, Account } = require('../db');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// SIGNUP

router.post("/signup", async (req, res) => {
    const { username, password, firstName, lastName } = req.body;

    try {
        const existingUser = await User.findOne({ username });

        if (existingUser) {
            return res.status(400).json({
                message: "Username already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            username,
            password: hashedPassword,
            firstName,
            lastName
        });

        const balance = Math.floor(Math.random()*10000)+1;

        await Account.create({
            userId:user._id,
            balance:balance
        })

        res.status(201).json({
            message: "User created successfully!",
            userId: user._id
        });

    } catch (error) {
        res.status(500).json({
            message: "Error while signing up"
        });
    }
});


// SIGNIN

router.post("/signin", async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username });

        if (!user) {
            return res.status(400).json({
                message: "User does not exist"
            });
        }

        const isValidPassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!isValidPassword) {
            return res.status(400).json({
                message: "Password is invalid"
            });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET
        );

        res.json({
            message: "Signin successful",
            token, userId: user._id
        });

    } catch (error) {
        res.status(500).json({
            message: "Error while signing in"
        });
    }
});


// UPDATE USER ROUTE

router.put("/update", authMiddleware, async (req, res) => {
    const { firstName, lastName, password } = req.body;

    try {
        const updateData = {};

        if (firstName) updateData.firstName = firstName;
        if (lastName) updateData.lastName = lastName;

        if (password) {
            updateData.password = await bcrypt.hash(password, 10);
        }

        await User.findByIdAndUpdate(
            req.userId,
            updateData
        );

        res.json({
            message: "User updated successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error while updating user"
        });
    }
});

//GET 

router.get("/bulk", authMiddleware, async (req ,res) =>{
  const filter = req.query.filter || "";

  const users = await User.find({
    _id: { $ne: req.userId },
    $or:[
      {
        firstName :{
          "$regex":filter, 
          "$options":"i"
        }
      },
      {
        lastName:{
          "$regex":filter,
          "$options":"i"
        }
      }
    ]
  });
  res.json({
        users: users.map(user => ({
            username: user.username,
            firstName: user.firstName,
            lastName: user.lastName,
            _id: user._id
        }))
    });
});

module.exports = router;
