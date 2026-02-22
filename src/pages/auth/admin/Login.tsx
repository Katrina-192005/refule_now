import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Shield, Eye, EyeOff, AlertCircle, Settings } from 'lucide-react';

interface AdminLoginFormData {
  email: string;
  password: string;
}

const AdminLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<AdminLoginFormData>();

  const onSubmit = async (data: AdminLoginFormData) => {
    try {
      setError('');
      // For development: ensure admin role by using email with 'admin'
      const adminEmail = data.email.includes('admin') ? data.email : `admin.${data.email}`;
      await login(adminEmail, data.password);
      
      toast({
        title: "Admin Access Granted",
        description: "Welcome to the admin dashboard.",
      });
      
      navigate('/admin', { replace: true });
    } catch (err) {
      setError('Invalid admin credentials');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-primary-dark/20 to-orange-900/20 px-4">
      <div className="w-full max-w-lg space-y-6">
        {/* Logo */}
        <div className="text-center">
          <Link to="/" className="inline-flex items-center space-x-2">
            <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 shadow-lg">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <div>
              <span className="font-bold text-2xl bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                RefuelNow
              </span>
              <div className="text-xs text-muted-foreground">Admin Portal</div>
            </div>
          </Link>
        </div>

        <Card className="card-elegant border-orange-200/20 bg-gradient-to-br from-white/95 to-orange-50/50 backdrop-blur">
          <CardHeader className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Settings className="h-5 w-5 text-orange-600" />
              <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                Administrator Access
              </Badge>
            </div>
            <CardTitle className="text-2xl text-gray-800">Admin Sign In</CardTitle>
            <CardDescription>
              Secure access to system administration
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Admin Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@refuelnow.com"
                  {...register('email', { required: 'Email is required' })}
                  className="bg-white/80"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter admin password"
                    {...register('password', { required: 'Password is required' })}
                    className="bg-white/80 pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white shadow-lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Authenticating...' : 'Access Admin Panel'}
              </Button>
            </form>

            <div className="mt-6 space-y-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  Need an admin account?{' '}
                  <Link to="/auth/admin/register" className="text-orange-600 hover:underline font-medium">
                    Request Access
                  </Link>
                </p>
              </div>
              
              <div className="text-center">
                <Link
                  to="/auth/user/login"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  ← Back to Customer Login
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminLogin;
