const express = require('express')
const router = express.Router()

const authware = require('../middleware/authware')
const { Account } = require('../models/User')
const { default: mongoose } = require('mongoose')



router.get("/balance",authware, async (req,res)=>{
  const account = await Account.findOne({
    userId: req.userId,
  })
    res.json({balance:account.balance})

})

//post request for managing transacrtions 

router.post("/transfer", authware, async (req, res) => {
  const session = await mongoose.startSession();
  try {
    const { amount, to } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ msg: "Invalid transfer amount" });
    }

    // Start transaction
    session.startTransaction();

    // Sender account
    const account = await Account.findOne({ userId: req.userId }).session(session);
    if (!account || account.balance < amount) {
      await session.abortTransaction();
      return res.status(400).json({ msg: "Insufficient funds" });
    }

    // Receiver account
    const toAccount = await Account.findOne({ userId: to }).session(session);
    if (!toAccount) {
      await session.abortTransaction();
      return res.status(404).json({ msg: "Recipient account not found" });
    }

    // Update balances
    await Account.updateOne(
      { userId: req.userId },
      { $inc: { balance: -amount } },
      { session }
    );

    await Account.updateOne(
      { userId: to },
      { $inc: { balance: amount } },
      { session }
    );

    await session.commitTransaction();

    res.json({ msg: "Funds transferred successfully" });
  } catch (error) {
    await session.abortTransaction();
    res.status(500).json({ msg: "Transaction failed", error: error.message });
  } finally {
    session.endSession();
  }
});

module.exports = router