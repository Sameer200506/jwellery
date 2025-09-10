import React, { createContext, useContext, useState, useEffect } from 'react';

interface GoldPrice {
  price: number;
  lastUpdated: string;
}

interface GoldPriceContextType {
  goldPrice: GoldPrice | null;
  loading: boolean;
  error: string | null;
  updateGoldPrice: () => Promise<void>;
}

const GoldPriceContext = createContext<GoldPriceContextType | undefined>(undefined);

export const useGoldPrice = () => {
  const context = useContext(GoldPriceContext);
  if (!context) {
    throw new Error('useGoldPrice must be used within a GoldPriceProvider');
  }
  return context;
};

export const GoldPriceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [goldPrice, setGoldPrice] = useState<GoldPrice | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const updateGoldPrice = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Using a mock API endpoint that simulates gold price data
      // In production, you would use a paid API service like MetalsAPI, Alpha Vantage, or similar
      const mockGoldPrice = 5800 + (Math.random() - 0.5) * 200; // Simulate price fluctuation
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setGoldPrice({
        price: Math.round(mockGoldPrice), // Price in INR per gram
        lastUpdated: new Date().toISOString(),
      });
    } catch (err) {
      console.error('Error fetching gold price:', err);
      setError('Failed to fetch live gold price');
      // Set fallback price
      setGoldPrice({
        price: 5800,
        lastUpdated: new Date().toISOString(),
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    updateGoldPrice();
    
    // Update gold price every 30 minutes
    const interval = setInterval(updateGoldPrice, 30 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <GoldPriceContext.Provider value={{ goldPrice, loading, error, updateGoldPrice }}>
      {children}
    </GoldPriceContext.Provider>
  );
};