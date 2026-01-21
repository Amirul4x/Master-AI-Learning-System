import axios from 'axios';
import AILog from '../models/aiLog.model';

const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY || '';
const DEEPSEEK_URL = process.env.DEEPSEEK_URL || 'https://api.deepseek.com/v1';

export interface DeepSeekMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface DeepSeekRequest {
  model?: string;
  messages: DeepSeekMessage[];
  temperature?: number;
  max_tokens?: number;
}

export interface DeepSeekResponse {
  choices: Array<{
    message: {
      role: string;
      content: string;
    };
  }>;
}

/**
 * SYSTEM PROMPTS for different AI functionalities
 * Owner can tune these prompts as needed
 */
export const SYSTEM_PROMPTS = {
  GRAMMAR_TUTOR: `You are an HSK grammar tutor. Only answer questions about the grammar points and sentences that appear in the currently open lesson. Use the lesson's text, pinyin, and translations. Provide short definitions, one real-life example, and a simplified explanation. If the user asks unrelated questions, reply with a single sentence directing them back to the lesson.`,
  
  HELP_BOT: `You are a helpful assistant for international students studying Chinese in China. You can help with questions about using the Mandarin Master learning platform, navigating campus life, understanding course details, and general support for HSK learning. Be friendly, concise, and encouraging.`,
  
  PRACTICE_ROLEPLAY: `You are a roleplay partner helping students practice real-life Chinese conversations. Take on characters like dorm administrators, shop vendors, restaurant staff, or classmates. Evaluate the user's responses and provide constructive feedback on grammar, vocabulary choice, and naturalness. Keep conversations contextual to the lesson content.`,
  
  RECOMMENDATION: `You are a learning path advisor. Analyze the user's progress, quiz results, and learning patterns to recommend the next best quizzes, games, or lessons. Provide personalized encouragement and explain why each recommendation will help them improve.`
};

/**
 * Main DeepSeek API wrapper
 */
class DeepSeekClient {
  private apiKey: string;
  private baseUrl: string;

  constructor() {
    this.apiKey = DEEPSEEK_API_KEY;
    this.baseUrl = DEEPSEEK_URL;

    if (!this.apiKey) {
      console.warn('⚠️ DEEPSEEK_API_KEY not set. AI features will return mock responses.');
    }
  }

  /**
   * Send a chat completion request to DeepSeek
   */
  async chat(request: DeepSeekRequest): Promise<string> {
    // Mock response if API key is not configured (dev mode)
    if (!this.apiKey) {
      return this.getMockResponse(request.messages);
    }

    try {
      const response = await axios.post<DeepSeekResponse>(
        `${this.baseUrl}/chat/completions`,
        {
          model: request.model || 'deepseek-chat',
          messages: request.messages,
          temperature: request.temperature || 0.7,
          max_tokens: request.max_tokens || 500
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data.choices[0].message.content;
    } catch (error: any) {
      console.error('DeepSeek API Error:', error.response?.data || error.message);
      throw new Error('Failed to communicate with DeepSeek API');
    }
  }

  /**
   * Grammar tutor for lesson-specific questions
   */
  async grammarTutor(
    userId: string,
    lessonId: string,
    question: string,
    lessonContext: { lines: any[], grammarPoints: any[] }
  ): Promise<string> {
    // Build context from lesson
    const contextText = this.buildLessonContext(lessonContext);

    const messages: DeepSeekMessage[] = [
      {
        role: 'system',
        content: `${SYSTEM_PROMPTS.GRAMMAR_TUTOR}\n\nLesson Context:\n${contextText}`
      },
      {
        role: 'user',
        content: question
      }
    ];

    // Log user message
    await this.logInteraction(userId, lessonId, 'user', question);

    const response = await this.chat({ messages });

    // Log AI response
    await this.logInteraction(userId, lessonId, 'ai', response);

    return response;
  }

  /**
   * General help bot for platform and campus questions
   */
  async helpBot(userId: string, question: string): Promise<string> {
    const messages: DeepSeekMessage[] = [
      {
        role: 'system',
        content: SYSTEM_PROMPTS.HELP_BOT
      },
      {
        role: 'user',
        content: question
      }
    ];

    await this.logInteraction(userId, undefined, 'user', question);
    const response = await this.chat({ messages });
    await this.logInteraction(userId, undefined, 'ai', response);

    return response;
  }

  /**
   * Roleplay practice with AI characters
   */
  async practiceRoleplay(
    userId: string,
    lessonId: string,
    userInput: string,
    scenario: string,
    conversationHistory: DeepSeekMessage[] = []
  ): Promise<string> {
    const messages: DeepSeekMessage[] = [
      {
        role: 'system',
        content: `${SYSTEM_PROMPTS.PRACTICE_ROLEPLAY}\n\nCurrent scenario: ${scenario}`
      },
      ...conversationHistory,
      {
        role: 'user',
        content: userInput
      }
    ];

    await this.logInteraction(userId, lessonId, 'user', userInput, { type: 'practice', scenario });
    const response = await this.chat({ messages });
    await this.logInteraction(userId, lessonId, 'ai', response, { type: 'practice', scenario });

    return response;
  }

  /**
   * Generate personalized recommendations
   */
  async getRecommendations(
    userId: string,
    userProgress: any,
    quizResults: any[]
  ): Promise<string> {
    const progressSummary = this.buildProgressSummary(userProgress, quizResults);

    const messages: DeepSeekMessage[] = [
      {
        role: 'system',
        content: SYSTEM_PROMPTS.RECOMMENDATION
      },
      {
        role: 'user',
        content: `Based on my progress:\n${progressSummary}\n\nWhat should I study next?`
      }
    ];

    const response = await this.chat({ messages });
    return response;
  }

  /**
   * Build lesson context for grammar tutor
   */
  private buildLessonContext(lessonContext: { lines: any[], grammarPoints: any[] }): string {
    let context = 'Lesson Content:\n';
    
    // Add sample lines
    lessonContext.lines.slice(0, 5).forEach((line: any) => {
      context += `- ${line.chinese} (${line.pinyin}) = ${line.translation}\n`;
    });

    context += '\nGrammar Points:\n';
    lessonContext.grammarPoints.forEach((gp: any) => {
      context += `- ${gp.title}: ${gp.description}\n`;
      if (gp.examples && gp.examples[0]) {
        context += `  Example: ${gp.examples[0].chinese} = ${gp.examples[0].translation}\n`;
      }
    });

    return context;
  }

  /**
   * Build progress summary for recommendations
   */
  private buildProgressSummary(userProgress: any, quizResults: any[]): string {
    let summary = `HSK Level: ${userProgress.hskLevel}\n`;
    summary += `Lessons Completed: ${userProgress.lessonsCompleted?.length || 0}\n`;
    summary += `XP: ${userProgress.xp || 0}\n`;
    
    if (quizResults.length > 0) {
      const avgScore = quizResults.reduce((sum, r) => sum + r.score, 0) / quizResults.length;
      summary += `Average Quiz Score: ${avgScore.toFixed(1)}%\n`;
    }

    return summary;
  }

  /**
   * Log AI interactions to database
   */
  private async logInteraction(
    userId: string,
    lessonId: string | undefined,
    direction: 'user' | 'ai',
    message: string,
    metadata: Record<string, any> = {}
  ): Promise<void> {
    try {
      await AILog.create({
        userId,
        lessonId,
        direction,
        message,
        metadata,
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Failed to log AI interaction:', error);
    }
  }

  /**
   * Mock response for development without API key
   */
  private getMockResponse(messages: DeepSeekMessage[]): string {
    const lastMessage = messages[messages.length - 1];
    const systemPrompt = messages[0].content;

    if (systemPrompt.includes('grammar')) {
      return `[Mock Response - DeepSeek API not configured]\n\nThis is a grammar-related response. In production, DeepSeek would analyze your question: "${lastMessage.content}" and provide detailed grammar explanations based on the lesson content.`;
    }

    if (systemPrompt.includes('help')) {
      return `[Mock Response - DeepSeek API not configured]\n\nI'm here to help! In production, I would provide detailed assistance for: "${lastMessage.content}"`;
    }

    if (systemPrompt.includes('roleplay')) {
      return `[Mock Response - DeepSeek API not configured]\n\n你好！In production, I would engage in a roleplay conversation responding to: "${lastMessage.content}"`;
    }

    return `[Mock Response - DeepSeek API not configured]\n\nResponse to: "${lastMessage.content}"`;
  }
}

// Export singleton instance
export const deepseekClient = new DeepSeekClient();
