import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';
import { ConfigService } from '@nestjs/config';
@Injectable()
export class AiService {
  private genAI: GoogleGenAI;
  private model: string;
  constructor(private readonly configService: ConfigService) {
    const apiKey = this.configService.get('GEMINI_API_KEY') as string;
    const model = this.configService.get('GEMINI_MODEL') as string;
    if (!model) {
      throw new InternalServerErrorException('Gemini model is not configured.');
    }
    this.model = model;
    if (!apiKey) {
      throw new InternalServerErrorException(
        'Gemini API key is not configured.',
      );
    }
    this.genAI = new GoogleGenAI({
      apiKey,
    });
  }
  async askAi(prompt: string) {
    try {
      const response = await this.genAI.models.generateContent({
        model: this.model,
        contents: [prompt],
      });
      return response.text;
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException('Failed to ask AI');
    }
  }
}
