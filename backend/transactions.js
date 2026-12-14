
const mongoose = require("mongoose");
const { Account } = require("./db");

const transferFunds = async (fromAccountId, toAccountId, amount) => {

    const session = await mongoose.startSession();

    try {
        // Start transaction
        session.startTransaction();

        // Check amount
        if (!Number.isSafeInteger(amount) || amount <= 0) {
            throw new Error("Invalid transfer amount");
        }

        if (fromAccountId === toAccountId) {
            throw new Error("Cannot transfer to the same account");
        }

        // Deduct money from sender's account
        const sender = await Account.updateOne(
            {
                _id: fromAccountId,
                balance: { $gte: amount }
            },
            {
                $inc: { balance: -amount }
            },
            { session }
        );

        if (sender.matchedCount !== 1) {
            throw new Error("Account not found or insufficient balance");
        }

        // Add money to receiver's account
        const receiver = await Account.updateOne(
            {
                _id: toAccountId
            },
            {
                $inc: { balance: amount }
            },
            { session }
        );

        if (receiver.matchedCount !== 1) {
            throw new Error("Receiver account not found");
        }

        // Commit transaction
        await session.commitTransaction();

        console.log("Transfer successful!");

    } catch (error) {

        // Rollback transaction
        await session.abortTransaction();

        console.log("Transfer failed:", error.message);

        throw error;

    } finally {
        session.endSession();
    }
};

module.exports = {
    transferFunds
};
