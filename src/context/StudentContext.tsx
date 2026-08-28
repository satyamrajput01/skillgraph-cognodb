// src/context/StudentContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Student } from '../types';
import { studentApi } from '../services/studentApi';

interface StudentContextType {
  students: Student[];
  selectedStudent: Student | null;
  setSelectedStudent: (student: Student) => void;
  setSelectedStudentById: (id: string) => void;
  isLoading: boolean;
  error: string | null;
  refreshStudents: () => Promise<void>;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export function StudentProvider({ children }: { children: React.ReactNode }) {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStudents = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await studentApi.getAll();
      setStudents(data || []);
      if (data && data.length > 0) {
        setSelectedStudent((prev) => {
          if (!prev) return data[0];
          const exists = data.find((s) => s.id === prev.id);
          return exists || data[0];
        });
      }
    } catch (err: any) {
      console.error('Failed to load students:', err);
      setError(err.message || 'Unable to load student directory.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const setSelectedStudentById = (id: string) => {
    const found = students.find((s) => s.id === id);
    if (found) {
      setSelectedStudent(found);
    }
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        selectedStudent,
        setSelectedStudent,
        setSelectedStudentById,
        isLoading,
        error,
        refreshStudents: fetchStudents
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudent() {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudent must be used within a StudentProvider');
  }
  return context;
}
