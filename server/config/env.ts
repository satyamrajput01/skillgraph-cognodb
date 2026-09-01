// server/config/env.ts
import dotenv from 'dotenv';
dotenv.config();

const cognodbUsername = process.env.COGNODB_USERNAME || process.env.COGNODB_USER || 'cognodb';
const cognodbPassword = process.env.COGNODB_PASSWORD || process.env.COGNODB_PASS || '';

export const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  cognodb: {
    uri: process.env.COGNODB_URI || '',
    username: cognodbUsername,
    password: cognodbPassword,
  },
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000'
};

export function isCognoDBConfigured(): boolean {
  return Boolean(config.cognodb.uri && config.cognodb.password);
}
