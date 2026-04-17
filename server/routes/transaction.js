const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const Wallet = require('../models/Wallet');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50);
    
    if (transactions.length === 0) {
      const wallets = await Wallet.find({ userId: req.userId });
      if (wallets.length > 0) {
        const sampleTransactions = [
          {
            userId: req.userId,
            walletId: wallets[0]._id,
            type: 'receive',
            amount: 0.05,
            currency: 'BTC',
            fromAddress: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
            description: 'Received BTC',
            status: 'confirmed',
            createdAt: new Date()
          },
          {
            userId: req.userId,
            walletId: wallets[0]._id,
            type: 'send',
            amount: 0.12,
            currency: 'BTC',
            toAddress: '3J98t1WpEZ73CNmYviecrnyiWrnqRhWNLy',
            description: 'Sent to Vault',
            status: 'confirmed',
            createdAt: new Date(Date.now() - 86400000)
          }
        ];
        
        const created = await Transaction.insertMany(sampleTransactions);
        return res.json(created);
      }
    }
    
    res.json(transactions);
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/send', authMiddleware, async (req, res) => {
  try {
    const { walletId, toAddress, amount, description } = req.body;
    
    if (!walletId || !toAddress || !amount) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    
    if (amount <= 0) {
      return res.status(400).json({ message: 'Amount must be greater than 0' });
    }
    
    const wallet = await Wallet.findOne({ 
      _id: walletId, 
      userId: req.userId 
    });
    
    if (!wallet) {
      return res.status(404).json({ message: 'Wallet not found' });
    }
    
    if (wallet.balance < amount) {
      return res.status(400).json({ message: 'Insufficient balance' });
    }
    
    wallet.balance -= amount;
    await wallet.save();
    
    const transaction = new Transaction({
      userId: req.userId,
      walletId: wallet._id,
      type: 'send',
      amount,
      currency: wallet.currency,
      toAddress,
      description: description || 'Sent crypto',
      status: 'confirmed'
    });
    
    await transaction.save();
    res.status(201).json({ transaction, wallet });
  } catch (error) {
    console.error('Send transaction error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/receive', authMiddleware, async (req, res) => {
  try {
    const { walletId, fromAddress, amount, description } = req.body;
    
    if (!walletId || !amount) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    
    if (amount <= 0) {
      return res.status(400).json({ message: 'Amount must be greater than 0' });
    }
    
    const wallet = await Wallet.findOne({ 
      _id: walletId, 
      userId: req.userId 
    });
    
    if (!wallet) {
      return res.status(404).json({ message: 'Wallet not found' });
    }
    
    wallet.balance += amount;
    await wallet.save();
    
    const transaction = new Transaction({
      userId: req.userId,
      walletId: wallet._id,
      type: 'receive',
      amount,
      currency: wallet.currency,
      fromAddress: fromAddress || 'External Wallet',
      description: description || 'Received crypto',
      status: 'confirmed'
    });
    
    await transaction.save();
    res.status(201).json({ transaction, wallet });
  } catch (error) {
    console.error('Receive transaction error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const transaction = await Transaction.findOne({ 
      _id: req.params.id, 
      userId: req.userId 
    });
    
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }
    
    res.json(transaction);
  } catch (error) {
    console.error('Get transaction error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
