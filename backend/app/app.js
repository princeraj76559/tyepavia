const express = require('express')
const sentencesModel = require('./models/sentences.model')
const adminModel = require('./models/admin.model')
const { GoogleGenAI } = require("@google/genai");
const dotenv = require('dotenv')
const cors = require('cors')


const app = express()


app.use(express.json())
app.use(cors())

dotenv.config()

const ai = new GoogleGenAI({
    apiKey : process.env.GEMINI_API_KEY
});

// app.get('/', (req, res) => {
// })

app.post('/addSentence', async (req, res) => {
    const data = req.body
    if (['easy', 'medium', 'hard'].includes(data.difficulty) && ['admin', 'AI'].includes(data.generatedBy)) {
        await sentencesModel.create({
            sentence: data.sentence,
            difficulty: data.difficulty,
            wordCount: data.wordCount,
            generatedBy: data.generatedBy
        })
        res.status(201).json({ message: "Done" })
    }
    else res.status(400).json({ message: "Invalid Request" })
})

// app.patch('/addSentence', async (req, res) => {
//     const data = req.body
//     if (['easy', 'medium', 'hard'].includes(data.difficulty)) {
//         await sentencesModel.updateOne(
//             { difficulty: data.difficulty },
//             {
//                 $addToSet: {
//                     sentences: data.sentence
//                 }
//             },
//             {
//                 upsert: true
//             }
//         )
//         res.status(201).json({message:"Sentence inserted to "+data.difficulty})
//     }
//     else res.send("Invalid difficulty")
// })


app.post('/admin', async (req, res) => {
    const data = req.body
    await adminModel.create({
        adminId: data.adminId,
        password: data.password
    })
    res.status(201).json({ message: "Admin Created Successfully" })
})












// Gemini API Calling

app.post('/analyze', async (req, res) => {
    const prompt = req.body.prompt
    try {
        console.log(prompt)
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        res.status(200).send(response.text);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to generate paragraph",
        });
    }

})

module.exports = app