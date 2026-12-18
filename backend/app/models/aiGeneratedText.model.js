const mongoose = require('mongoose')

const aiGeneratedTextSchema = new mongoose.Schema({
    mistakes: String,
    sentenceId : { type: mongoose.Schema.Types.ObjectId, ref: 'sentences' }
})

const aiGeneratedTextModel = mongoose.model("aiGeneratedText",aiGeneratedTextSchema)

module.exports = aiGeneratedTextModel




// authorId: existingUser._id