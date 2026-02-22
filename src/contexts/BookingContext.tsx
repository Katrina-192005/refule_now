import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useAuth } from './AuthContext';

interface BookingLimits {
  userId: string;
  bookingsThisYear: number;
  lastBookingDate: string;
}

interface BookingContextType {
  canBookGas: () => { allowed: boolean; message: string };
  recordBooking: () => void;
  getBookingCount: () => number;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider');
  }
  return context;
};

export const BookingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [bookingLimits, setBookingLimits] = useState<Record<string, BookingLimits>>({});

  const getCurrentYear = () => new Date().getFullYear();
  const getCurrentMonth = () => new Date().getMonth();

  const canBookGas = () => {
    if (!user) {
      return { allowed: false, message: 'Please login to book gas' };
    }

    const userLimits = bookingLimits[user.id];
    if (!userLimits) {
      return { allowed: true, message: '' };
    }

    const lastBookingDate = new Date(userLimits.lastBookingDate);
    const lastBookingYear = lastBookingDate.getFullYear();
    const lastBookingMonth = lastBookingDate.getMonth();
    const currentYear = getCurrentYear();
    const currentMonth = getCurrentMonth();

    // Reset counter if new year
    if (lastBookingYear < currentYear) {
      return { allowed: true, message: '' };
    }

    // Check yearly limit (12 cylinders per year)
    if (userLimits.bookingsThisYear >= 12) {
      return {
        allowed: false,
        message: `You have reached your annual limit of 12 cylinders. You have booked ${userLimits.bookingsThisYear} cylinders this year.`
      };
    }

    // Check monthly limit (1 cylinder per month)
    if (lastBookingYear === currentYear && lastBookingMonth === currentMonth) {
      return {
        allowed: false,
        message: `You can only book 1 cylinder per month. Your last booking was on ${lastBookingDate.toLocaleDateString()}. Please try again next month.`
      };
    }

    return { allowed: true, message: '' };
  };

  const recordBooking = () => {
    if (!user) return;

    const userLimits = bookingLimits[user.id];
    const currentYear = getCurrentYear();
    const now = new Date().toISOString();

    if (!userLimits) {
      setBookingLimits(prev => ({
        ...prev,
        [user.id]: {
          userId: user.id,
          bookingsThisYear: 1,
          lastBookingDate: now
        }
      }));
      return;
    }

    const lastBookingYear = new Date(userLimits.lastBookingDate).getFullYear();
    const isNewYear = lastBookingYear < currentYear;

    setBookingLimits(prev => ({
      ...prev,
      [user.id]: {
        userId: user.id,
        bookingsThisYear: isNewYear ? 1 : userLimits.bookingsThisYear + 1,
        lastBookingDate: now
      }
    }));
  };

  const getBookingCount = () => {
    if (!user) return 0;
    const userLimits = bookingLimits[user.id];
    if (!userLimits) return 0;
    
    const currentYear = getCurrentYear();
    const lastBookingYear = new Date(userLimits.lastBookingDate).getFullYear();
    
    return lastBookingYear === currentYear ? userLimits.bookingsThisYear : 0;
  };

  return (
    <BookingContext.Provider value={{ canBookGas, recordBooking, getBookingCount }}>
      {children}
    </BookingContext.Provider>
  );
};
