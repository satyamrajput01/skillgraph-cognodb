// server/db/driver.ts
import neo4j, { Driver, Session, QueryResult, RecordShape } from 'neo4j-driver';
import { config, isCognoDBConfigured } from '../config/env';

let driverInstance: Driver | null = null;
let isConnected = false;
let connectionError: string | null = null;

export async function initDriver(): Promise<{ connected: boolean; error: string | null }> {
  if (!isCognoDBConfigured()) {
    connectionError = 'CognoDB environment variables (COGNODB_URI, COGNODB_PASSWORD) are not set. Running in local graph simulation mode.';
    console.warn(`[CognoDB Driver] ${connectionError}`);
    return { connected: false, error: connectionError };
  }

  try {
    console.log(`[CognoDB Driver] Initializing connection to ${config.cognodb.uri}...`);
    driverInstance = neo4j.driver(
      config.cognodb.uri,
      neo4j.auth.basic(config.cognodb.username, config.cognodb.password),
      {
        maxConnectionLifetime: 30 * 60 * 1000,
        maxConnectionPoolSize: 50,
        connectionAcquisitionTimeout: 10000,
        disableLosslessIntegers: true
      }
    );

    const serverInfo: any = await driverInstance.verifyConnectivity();
    isConnected = true;
    connectionError = null;
    console.log(`[CognoDB Driver] Successfully connected to CognoDB/Neo4j database:`, serverInfo?.address || config.cognodb.uri);
    return { connected: true, error: null };
  } catch (error: any) {
    isConnected = false;
    connectionError = error.message || 'Unknown database connection error';
    console.error(`[CognoDB Driver] Connection failed: ${connectionError}`);
    return { connected: false, error: connectionError };
  }
}

export function getDriver(): Driver | null {
  return driverInstance;
}

export function isDatabaseConnected(): boolean {
  return isConnected;
}

export function getConnectionStatus() {
  return {
    isConfigured: isCognoDBConfigured(),
    isConnected,
    uri: config.cognodb.uri ? config.cognodb.uri.replace(/:[^:@]+@/, ':***@') : null,
    username: config.cognodb.username,
    error: connectionError
  };
}

export async function runCypherQuery<T = any>(
  cypher: string,
  params: Record<string, any> = {}
): Promise<T[]> {
  if (!driverInstance || !isConnected) {
    throw new Error('DATABASE_UNAVAILABLE: CognoDB driver is not connected.');
  }

  const session: Session = driverInstance.session();
  try {
    const result: QueryResult = await session.run(cypher, params);
    return result.records.map((record) => {
      const obj: Record<string, any> = {};
      record.keys.forEach((key: any) => {
        const keyStr = String(key);
        const val = record.get(key);
        // Normalize Neo4j properties if it's a Node or Relationship
        if (val && typeof val === 'object' && 'properties' in val) {
          obj[keyStr] = val.properties;
        } else {
          obj[keyStr] = val;
        }
      });
      return obj as T;
    });
  } finally {
    await session.close();
  }
}

export async function closeDriver(): Promise<void> {
  if (driverInstance) {
    console.log('[CognoDB Driver] Closing driver connections...');
    await driverInstance.close();
    driverInstance = null;
    isConnected = false;
  }
}
