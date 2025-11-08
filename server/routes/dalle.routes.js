import express from "express";
import * as dotenv from 'dotenv'
import { OpenAI } from 'openai'

dotenv.config()

const router = express.Router()

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
})

router.route('/').get((req, res) => {
    res.status(200).json({ message: "Hello from DALL.E ROUTES"})
})

router.route('/').post(async (req, res) => {
    try {
        const { prompt } = req.body;

        // Validate input
        if (!prompt || typeof prompt !== 'string') {
            return res.status(400).json({ message: "Invalid prompt provided" });
        }

        if (prompt.length > 1000) {
            return res.status(400).json({ message: "Prompt too long. Maximum 1000 characters." });
        }

        const response = await openai.images.generate({
            model: "dall-e-2",
            prompt,
            n: 1,
            size: '1024x1024',
            response_format: 'b64_json'
        });

        const image = response.data[0].b64_json

        res.status(200).json({ photo: image })
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Something went wrong"})
    }
})

export default router