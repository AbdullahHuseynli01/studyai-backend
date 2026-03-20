import express from "express";
import { generateContent } from "../services/aiService.js";

const router  = express.Router();

router.post("/generate", async (req, res) => {
    try{
        const { topic } = req.body;

        if(!topic ) {
            return res.status(400).json({error: "Topic is required!"})
        }

        const result = await generateContent(topic);

        res.json({ result })

    } catch(error) {
        console.error("Error generating content:", error);
        res.status(500).json({error: `Failed to generate content: ${error.message}`})
    }
})


export default router;