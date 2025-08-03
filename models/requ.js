const mongoose = require('mongoose');

const reqSchema = new mongoose.Schema({
    user: String,
    pass: String,
    pfp: String
})

module.exports = mongoose.model('Request', reqSchema);