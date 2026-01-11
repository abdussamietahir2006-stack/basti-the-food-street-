
import { ReservationData } from './types';

const API_BASE_URL = 'http://localhost:5000/api';

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const apiService = {
  async createReservation(data: ReservationData): Promise<{ success: boolean; data?: ReservationData; error?: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/reservations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Failed to connect to backend server');
      
      const result = await response.json();
      return { success: true, data: result };
    } catch (error) {
      console.warn('Backend server not detected. Simulating LocalStorage persistence...');
      const mockId = Math.random().toString(36).substr(2, 9);
      const savedData = { 
        ...data, 
        id: mockId, 
        status: 'Pending' as const, 
        createdAt: new Date().toISOString() 
      };
      const existing = JSON.parse(localStorage.getItem('basti_reservations') || '[]');
      localStorage.setItem('basti_reservations', JSON.stringify([...existing, savedData]));
      await new Promise(resolve => setTimeout(resolve, 800));
      return { success: true, data: savedData };
    }
  },

  async sendMessage(data: ContactMessage): Promise<{ success: boolean; error?: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Failed to connect to backend server');
      return { success: true };
    } catch (error) {
      console.warn('Backend server not detected. Simulating contact message persistence...');
      const existing = JSON.parse(localStorage.getItem('basti_messages') || '[]');
      localStorage.setItem('basti_messages', JSON.stringify([...existing, { ...data, createdAt: new Date().toISOString() }]));
      await new Promise(resolve => setTimeout(resolve, 800));
      return { success: true };
    }
  }
};
