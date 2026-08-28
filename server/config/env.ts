// server/config/env.ts
import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  cognodb: {
    uri: process.env.COGNODB_URI || '',
    username: process.env.COGNODB_USERNAME || 'cognodb',
    password: process.env.COGNODB_PASSWORD || '',
  },
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000'
};

export function isCognoDBConfigured(): boolean {
  return Boolean(config.cognodb.uri && config.cognodb.password);
}
