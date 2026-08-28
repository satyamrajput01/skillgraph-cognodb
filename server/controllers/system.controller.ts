// server/controllers/system.controller.ts
import { Request, Response } from 'express';
import { getConnectionStatus, isDatabaseConnected, initDriver, runCypherQuery } from '../db/driver';
import { seedCognoDB } from '../../database/seed/seed';

export async function getHealth(req: Request, res: Response) {
  let isLive = false;
  let liveError: string | null = null;

  if (isDatabaseConnected()) {
    try {
      const result = await runCypherQuery('RETURN 1 AS connected');
      if (result && result.length > 0) {
        isLive = true;
      }
    } catch (err: any) {
      liveError = err.message;
      isLive = false;
    }
  }

  const status = getConnectionStatus();

  if (isLive) {
    return res.status(200).json({
      status: 'ok',
      database: 'connected',
      engine: 'CognoDB / Neo4j Bolt',
      details: {
        isConfigured: status.isConfigured,
        isConnected: true,
        uri: status.uri,
        username: status.username,
        error: null
      }
    });
  }

  return res.status(503).json({
    status: 'error',
    database: 'unavailable',
    engine: 'CognoDB / Neo4j Bolt',
    error: liveError || status.error || 'The application could not connect to CognoDB. Please try again.',
    details: {
      isConfigured: status.isConfigured,
      isConnected: false,
      uri: status.uri,
      username: status.username,
      error: liveError || status.error
    }
  });
}

export async function retryConnection(req: Request, res: Response) {
  const result = await initDriver();
  res.json({
    success: result.connected,
    error: result.error,
    status: getConnectionStatus()
  });
}

export async function triggerSeed(req: Request, res: Response) {
  try {
    const result = await seedCognoDB();
    res.json({
      success: true,
      message: 'Database seeded successfully',
      result
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: {
        code: 'SEED_ERROR',
        message: error.message || 'Failed to seed database'
      }
    });
  }
}
