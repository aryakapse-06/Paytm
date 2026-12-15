const express = require("express");
const { Account } = require("../db");
const { transferFunds } = require("../transactions");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

router.get("/balance", authMiddleware, async (req, res) => {
    try {
        const account = await Account.findOne({ userId: req.userId });
        if (!account) return res.status(404).json({ message: "Account not found" });
        res.json({ balance: account.balance });
    } catch {
        res.status(500).json({ message: "Could not load your balance" });
    }
});

router.post("/transfer", authMiddleware, async (req, res) => {
    const { to, amount } = req.body || {};
    if (typeof to !== "string" || !/^[a-f0-9]{24}$/i.test(to) ||
        to.toLowerCase() === req.userId || !Number.isSafeInteger(amount) || amount < 1) {
        return res.status(400).json({ message: "Check the recipient and amount" });
    }

    try {
        const [sender, receiver] = await Promise.all([
            Account.findOne({ userId: req.userId }),
            Account.findOne({ userId: to })
        ]);
        if (!sender || !receiver) return res.status(404).json({ message: "Account not found" });
        await transferFunds(sender.id, receiver.id, amount);
        res.json({ message: "Transfer successful" });
    } catch (error) {
        if (error.message === "Account not found or insufficient balance") {
            return res.status(400).json({ message: "Insufficient balance" });
        }
        res.status(500).json({ message: "Unable to confirm transfer. Check your balance before trying again." });
    }
});

module.exports = router;
