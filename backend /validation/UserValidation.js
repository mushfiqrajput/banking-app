const zod = require('zod')

const signupSchema = zod.object({
  firstName: zod.string().min(3).max(20),
  lastName: zod.string().min(3).max(20),
  email: zod.string().email({email:"invalid format"}),
  password: zod.string().min(6).max(30)
})

const signinSchema = zod.object({
  email:zod.string().email({message:"invalid format"}),
  password:zod.string().min(6).max(20)
})

const updateSchema =  zod.object({
  firstName: zod.string().min(3).max(20).optional(),
  lastName: zod.string().min(4).max(20).optional(),
  password: zod.string().min(6).max(20).optional()
})

module.exports =  {signupSchema,signinSchema,updateSchema}