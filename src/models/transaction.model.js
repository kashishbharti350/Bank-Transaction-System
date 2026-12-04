const mongoose = require('mongoose');



const transactionSchema = new mongoose.Schema({
    fromAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Account',
        required:[true,"Transaction must be associated with a from account"],
        index:true
    },
    toAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Account',
        required:[true,"Transaction must be associated with a to account"],
        index:true
    },

    status: {
        type: String,
        enum:{
            values:["pending","completed","failed","reversed"],
            message:"Transaction status must be either pending, completed, failed, or reversed"
        },
        default:"pending"
        } , 

    amount: {
        type: Number,
        required:[true,"Transaction must have an amount"],
        min:[0,"Transaction amount must be a positive number"]
    },
    idempotencyKey: {
        type: String,
        required:[true,"Transaction must have an idempotency key"],     
        index:true,
        unique:true
    }
    
});

const transactionModel = mongoose.model('transaction', transactionSchema);
modeule.exports = transactionModel;
