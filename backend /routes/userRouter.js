const express = require('express')
const router = express.Router()
const { signupSchema, signinSchema, updateSchema } = require('../validation/UserValidation')
const {User,Account} = require('../models/User')
const jwt = require('jsonwebtoken')
const JWT_SECRET = require('../config')
const authware = require('../middleware/authware')




router.post('/signup', async (req, res) => {
  const payload = req.body
  const parsedPayload = signupSchema.safeParse(payload)
  if (!parsedPayload.success) return res.status(400).json({ msg: 'Invalid input', errors: parsedPayload.error.errors })
   const {email} = parsedPayload.data
    const findUser = await User.findOne({email})
  if(findUser)
  {
    return res.status(401).json({msg:"user exists"})
  }
  const user = await User.create(parsedPayload.data)
  await Account.create({
      userId: user._id,
    balance: 1+ Math.random() * 10000
  })

  const token = jwt.sign({id:user._id
  },JWT_SECRET)
  res.json({msg:"user created successfully",token:token})
})

  


 

router.post('/signin', async (req, res) => {
  const parsedPayload = signinSchema.safeParse(req.body)
  if (!parsedPayload.success) return res.status(400).json({ msg: 'Invalid credentials', errors: parsedPayload.error.errors })
  const { email, password } = parsedPayload.data
  const found = await User.findOne({ email, password })
  if (!found) return res.status(401).json({ msg: 'User not found' })
    const token = jwt.sign({id:found._id},JWT_SECRET,{expiresIn: "1h"})
  res.status(200).json({ token:token, firstName:found.firstName, userId:found._id})
})

router.put('/update', authware, async (req, res) => {
  const parsedPayload = updateSchema.safeParse(req.body)
  if (!parsedPayload.success) return res.status(400).json({ msg: 'Invalid input', errors: parsedPayload.error.errors })
  const updatedUser = await User.findByIdAndUpdate(req.userId, parsedPayload.data, { new: true })
  if (!updatedUser) return res.status(404).json({ msg: 'User not found' })
  res.status(200).json({ msg: 'User updated', user: updatedUser })
})

router.get('/bulk' ,async (req,res)=>{
  const filter = req.query.filter

  const users = await User.find({
    $or: [{
      firstName:{
        "$regex":filter,
        $options: "i"
      }
    },{
      lastName:{
        "$regex":filter,
        $options: "i"
      }
    }]
  })
  res.json({
    user: users.map(user => ({
      firstName:user.firstName,
      lastName:user.lastName,
      email:user.email,
      _id:user._id
    }))
  })
})

module.exports = router
