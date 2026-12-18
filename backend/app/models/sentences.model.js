const mongoose = require('mongoose')

const sentencesSchema = new mongoose.Schema({
    sentence: String,
    difficulty: {
        type: String,
        enum : ['easy','medium', 'hard']
    },
    wordCount: Number,
    generatedBy: {
        type: String,
        enum : ['admin', 'AI']
    }
})

const sentencesModel = mongoose.model("sentences",sentencesSchema)

module.exports = sentencesModel