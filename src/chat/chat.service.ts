import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';

@Injectable()
export class ChatService {
  private openai: OpenAI;

  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.GROQ_API_KEY,
      baseURL: 'https://api.groq.com/openai/v1',
    });
  }
  async getChatResponse(message: string) {
    const response = await this.openai.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content:
            'You are a friendly English tutor. Correct grammar and explain mistakes clearly.',
        },
        {
          role: 'user',
          content: message,
        },
      ],
    });
    return response.choices[0].message.content;
  }
}
