import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      // Redirect authenticated users to their respective dashboards
      switch (user.role) {
        case 'admin':
          navigate('/admin');
          break;
        case 'delivery':
          navigate('/delivery');
          break;
        default:
          navigate('/dashboard');
      }
    }
  }, [user, navigate]);

  // This will redirect to Landing component via App.tsx routing
  return null;
};

export default Index;
