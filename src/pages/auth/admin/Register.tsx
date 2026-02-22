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

interface AdminRegisterFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  adminCode: string;
}

const AdminRegister = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const { register: registerUser } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors, isSubmitting }, watch } = useForm<AdminRegisterFormData>();

  const password = watch('password');

  const onSubmit = async (data: AdminRegisterFormData) => {
    try {
      setError('');
      
      // For development: simplified admin code validation
      if (data.adminCode !== 'ADMIN2024') {
        setError('Invalid admin authorization code. Use: ADMIN2024');
        return;
      }

      if (data.password !== data.confirmPassword) {
        setError('Passwords do not match');
        return;
      }

      // Ensure email contains 'admin' for proper role assignment
      const adminEmail = data.email.includes('admin') ? data.email : `admin.${data.email}`;

      await registerUser({
        email: adminEmail,
        password: data.password,
        firstName: data.firstName,
        lastName: data.lastName,
        role: 'admin'
      });
      
      toast({
        title: "Admin Account Created",
        description: "Your admin account has been successfully created.",
      });
      
      navigate('/admin', { replace: true });
    } catch (err) {
      setError('Failed to create admin account');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-primary-dark/20 to-orange-900/20 px-4 py-8">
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
            <CardTitle className="text-2xl text-gray-800">Create Admin Account</CardTitle>
            <CardDescription>
              Register for administrator access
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

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    placeholder="John"
                    {...register('firstName', { required: 'First name is required' })}
                    className="bg-white/80"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    placeholder="Doe"
                    {...register('lastName', { required: 'Last name is required' })}
                    className="bg-white/80"
                  />
                </div>
              </div>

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
                    placeholder="Create a strong password"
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

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm your password"
                    {...register('confirmPassword', { required: 'Please confirm password' })}
                    className="bg-white/80 pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="adminCode">Admin Authorization Code</Label>
                <Input
                  id="adminCode"
                  type="password"
                  placeholder="Enter admin authorization code"
                  {...register('adminCode', { required: 'Authorization code is required' })}
                  className="bg-white/80"
                />
                <p className="text-xs text-muted-foreground">
                  Use code: <span className="font-mono font-semibold">ADMIN2024</span> for development
                </p>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white shadow-lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating Account...' : 'Create Admin Account'}
              </Button>
            </form>

            <div className="mt-6 space-y-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  Already have an admin account?{' '}
                  <Link to="/auth/admin/login" className="text-orange-600 hover:underline font-medium">
                    Sign in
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

export default AdminRegister;
