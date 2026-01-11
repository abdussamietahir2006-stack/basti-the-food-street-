
import { ReservationData } from './types';

// In a real production environment, this would be your deployed backend URL
const API_BASE_URL = 'http://localhost:5000/api';

export const apiService = {
  /**
   * Submit a new reservation to the MongoDB backend.
   * Includes a simulation fallback for the live preview.
   */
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
      console.warn('Backend server not detected. Simulating successful MongoDB persistence in LocalStorage...');
      
      // Simulation Logic for preview environments without a running Node.js process
      const mockId = Math.random().toString(36).substr(2, 9);
      const savedData = { 
        ...data, 
        id: mockId, 
        status: 'Pending' as const, 
        createdAt: new Date().toISOString() 
      };
      
      const existing = JSON.parse(localStorage.getItem('basti_reservations') || '[]');
      localStorage.setItem('basti_reservations', JSON.stringify([...existing, savedData]));
      
      // Artificially delay to mimic network latency
      await new Promise(resolve => setTimeout(resolve, 800));
      
      return { success: true, data: savedData };
    }
  },

  /**
   * Fetch all reservations (Admin use-case)
   */
  async getReservations(): Promise<ReservationData[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/reservations`);
      if (!response.ok) throw new Error('Failed to fetch');
      return await response.json();
    } catch (error) {
      return JSON.parse(localStorage.getItem('basti_reservations') || '[]');
    }
  }
};
