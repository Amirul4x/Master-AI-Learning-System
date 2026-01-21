import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { getFileUrl } from './s3';

const TTS_PROVIDER = process.env.TTS_PROVIDER || 'deepseek';
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY || '';
const DEEPSEEK_URL = process.env.DEEPSEEK_URL || 'https://api.deepseek.com/v1';

/**
 * Generate speech from text using configured TTS provider
 */
export const generateSpeech = async (
  text: string,
  language: 'zh' | 'en' = 'zh',
  voiceSpeed: number = 1.0
): Promise<string> => {
  if (TTS_PROVIDER === 'deepseek') {
    return await generateDeepSeekTTS(text, language, voiceSpeed);
  } else if (TTS_PROVIDER === 'google') {
    return await generateGoogleTTS(text, language, voiceSpeed);
  } else if (TTS_PROVIDER === 'azure') {
    return await generateAzureTTS(text, language, voiceSpeed);
  } else {
    // Fallback to mock audio URL
    return getMockAudioUrl(text, language);
  }
};

/**
 * Generate TTS using DeepSeek API
 */
const generateDeepSeekTTS = async (
  text: string,
  language: 'zh' | 'en',
  voiceSpeed: number
): Promise<string> => {
  if (!DEEPSEEK_API_KEY) {
    console.warn('DeepSeek API key not configured, returning mock audio URL');
    return getMockAudioUrl(text, language);
  }

  try {
    // Note: This is a placeholder. Replace with actual DeepSeek TTS endpoint
    // when available in their API documentation
    const response = await axios.post(
      `${DEEPSEEK_URL}/tts`,
      {
        text,
        language,
        speed: voiceSpeed
      },
      {
        headers: {
          'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
          'Content-Type': 'application/json'
        },
        responseType: 'arraybuffer'
      }
    );

    // Save audio file
    const audioBuffer = Buffer.from(response.data);
    const fileName = `audio/${language}/${uuidv4()}.mp3`;
    
    // Save to local storage (or upload to S3)
    const uploadDir = path.join(process.cwd(), 'uploads', 'audio', language);
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    
    const filePath = path.join(uploadDir, `${uuidv4()}.mp3`);
    fs.writeFileSync(filePath, audioBuffer);

    return getFileUrl(fileName);
  } catch (error: any) {
    console.error('DeepSeek TTS error:', error.message);
    return getMockAudioUrl(text, language);
  }
};

/**
 * Generate TTS using Google Cloud Text-to-Speech
 * (Placeholder - implement when needed)
 */
const generateGoogleTTS = async (
  text: string,
  language: 'zh' | 'en',
  voiceSpeed: number
): Promise<string> => {
  console.warn('Google TTS not implemented, returning mock audio URL');
  return getMockAudioUrl(text, language);
};

/**
 * Generate TTS using Azure Cognitive Services
 * (Placeholder - implement when needed)
 */
const generateAzureTTS = async (
  text: string,
  language: 'zh' | 'en',
  voiceSpeed: number
): Promise<string> => {
  console.warn('Azure TTS not implemented, returning mock audio URL');
  return getMockAudioUrl(text, language);
};

/**
 * Get mock audio URL for development
 */
const getMockAudioUrl = (text: string, language: 'zh' | 'en'): string => {
  // Return a placeholder audio URL
  // In production, this should generate actual TTS
  return `/audio/mock/${language}/${encodeURIComponent(text.substring(0, 30))}.mp3`;
};

/**
 * Generate audio for a lesson line (both Chinese and English)
 */
export const generateLineAudio = async (
  chinese: string,
  english: string
): Promise<{ chineseAudioUrl: string; englishAudioUrl: string }> => {
  const [chineseAudioUrl, englishAudioUrl] = await Promise.all([
    generateSpeech(chinese, 'zh'),
    generateSpeech(english, 'en')
  ]);

  return { chineseAudioUrl, englishAudioUrl };
};

/**
 * Generate audio for a word
 */
export const generateWordAudio = async (word: string): Promise<string> => {
  return await generateSpeech(word, 'zh');
};

/**
 * Batch generate audio for multiple words
 */
export const batchGenerateWordAudio = async (
  words: string[]
): Promise<Record<string, string>> => {
  const audioUrls: Record<string, string> = {};

  // Generate in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < words.length; i += batchSize) {
    const batch = words.slice(i, i + batchSize);
    const results = await Promise.all(
      batch.map(async (word) => ({
        word,
        url: await generateWordAudio(word)
      }))
    );

    results.forEach(({ word, url }) => {
      audioUrls[word] = url;
    });
  }

  return audioUrls;
};










