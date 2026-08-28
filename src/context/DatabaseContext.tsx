// src/context/DatabaseContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { DatabaseHealth } from '../types';
import { systemApi } from '../services/systemApi';

interface DatabaseContextType {
  health: DatabaseHealth | null;
  isLoading: boolean;
  isRetrying: boolean;
  isSeeding: boolean;
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
  checkHealth: () => Promise<void>;
  retryConnection: () => Promise<boolean>;
  seedDatabase: () => Promise<boolean>;
}

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

export function DatabaseProvider({ children }: { children: React.ReactNode }) {
  const [health, setHealth] = useState<DatabaseHealth | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRetrying, setIsRetrying] = useState<boolean>(false);
  const [isSeeding, setIsSeeding] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const checkHealth = async () => {
    try {
      const data = await systemApi.getHealth();
      setHealth(data);
    } catch (err) {
      console.warn('Could not reach backend health check:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const retryConnection = async (): Promise<boolean> => {
    setIsRetrying(true);
    try {
      const result = await systemApi.retryConnection();
      await checkHealth();
      return result.success;
    } catch (err) {
      console.error('Connection retry failed:', err);
      return false;
    } finally {
      setIsRetrying(false);
    }
  };

  const seedDatabase = async (): Promise<boolean> => {
    setIsSeeding(true);
    try {
      const result = await systemApi.triggerSeed();
      await checkHealth();
      return result.success;
    } catch (err) {
      console.error('Seeding request failed:', err);
      return false;
    } finally {
      setIsSeeding(false);
    }
  };

  useEffect(() => {
    checkHealth();
    // Periodic status check every 30s
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <DatabaseContext.Provider
      value={{
        health,
        isLoading,
        isRetrying,
        isSeeding,
        isModalOpen,
        setIsModalOpen,
        checkHealth,
        retryConnection,
        seedDatabase
      }}
    >
      {children}
    </DatabaseContext.Provider>
  );
}

export function useDatabase() {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error('useDatabase must be used within a DatabaseProvider');
  }
  return context;
}
