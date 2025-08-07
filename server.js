// server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { OpenAI } from 'openai';

dotenv.config();

const app = express();
const port = 3001;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.use(cors());
app.use(express.json());

app.post('/api/generate-question', async (req, res) => {
  const { char } = req.body;

  try {
    const prompt = `「${char}」で始まる、日本語の疑問文を1つ考えてください。30文字以内で、小学生から大人まで考えさせられる内容にしてください。`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4.1',
      messages: [{ role: 'user', content: prompt }],
    });

    const question = completion.choices[0].message.content.trim();
    res.json({ question });
  } catch (error) {
    console.error('API error:', error.message);
    res.status(500).json({ error: '生成に失敗しました' });
  }
});

app.listen(port, () => {
  console.log(`✅ サーバーが http://localhost:${port} で稼働中`);
});
