const mongoose = require('mongoose');

const infoSchema = new mongoose.Schema({
    version: String,
    announcement: String
})


module.exports = mongoose.model('info', infoSchema)