import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { Fuel, Bell, User, LogOut, Settings, ShoppingCart } from 'lucide-react';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getRoleBadge = () => {
    switch (user?.role) {
      case 'admin':
        return <Badge variant="destructive" className="ml-2">Admin</Badge>;
      case 'delivery':
        return <Badge variant="secondary" className="ml-2">Delivery</Badge>;
      default:
        return null;
    }
  };

  // Only show header on authenticated pages
  if (!user) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-accent">
            <Fuel className="h-6 w-6 text-white" />
          </div>
          <span className="font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            RefuelNow
          </span>
        </Link>

        {/* Navigation - Only show when authenticated */}
        {user && (
          <nav className="flex items-center space-x-6">
            {user.role === 'customer' && (
              <>
                <Link to="/dashboard" className="text-sm font-medium hover:text-primary transition-colors">
                  Dashboard
                </Link>
                <Link to="/book" className="text-sm font-medium hover:text-primary transition-colors">
                  Book Gas
                </Link>
                <Link to="/subscriptions" className="text-sm font-medium hover:text-primary transition-colors">
                  Subscriptions
                </Link>
                <Link to="/history" className="text-sm font-medium hover:text-primary transition-colors">
                  History
                </Link>
              </>
            )}
            
            {user.role === 'admin' && (
              <>
                <Link to="/admin" className="text-sm font-medium hover:text-primary transition-colors">
                  Dashboard
                </Link>
                <Link to="/admin/orders" className="text-sm font-medium hover:text-primary transition-colors">
                  Orders
                </Link>
                <Link to="/admin/users" className="text-sm font-medium hover:text-primary transition-colors">
                  Users
                </Link>
                <Link to="/admin/inventory" className="text-sm font-medium hover:text-primary transition-colors">
                  Inventory
                </Link>
                <Link to="/admin/delivery" className="text-sm font-medium hover:text-primary transition-colors">
                  Delivery
                </Link>
                <Link to="/admin/complaints" className="text-sm font-medium hover:text-primary transition-colors">
                  Complaints
                </Link>
                <Link to="/admin/promotions" className="text-sm font-medium hover:text-primary transition-colors">
                  Promotions
                </Link>
                <Link to="/admin/analytics" className="text-sm font-medium hover:text-primary transition-colors">
                  Analytics
                </Link>
              </>
            )}

            {user.role === 'delivery' && (
              <>
                <Link to="/delivery" className="text-sm font-medium hover:text-primary transition-colors">
                  Dashboard
                </Link>
                <Link to="/delivery/orders" className="text-sm font-medium hover:text-primary transition-colors">
                  My Orders
                </Link>
                <Link to="/delivery/route" className="text-sm font-medium hover:text-primary transition-colors">
                  Route
                </Link>
              </>
            )}
          </nav>
        )}

        {/* User Actions */}
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              {/* Notifications */}
              <Button 
                variant="ghost" 
                size="icon" 
                className="relative" 
                onClick={() => navigate('/notifications')}
              >
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-xs text-destructive-foreground flex items-center justify-center">
                  3
                </span>
              </Button>

              {/* Shopping Cart for customers */}
              {user.role === 'customer' && (
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="relative"
                  onClick={() => navigate('/cart')}
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-secondary text-xs text-secondary-foreground flex items-center justify-center">
                    2
                  </span>
                </Button>
              )}

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-auto px-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {user.firstName[0]}{user.lastName[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="ml-2 hidden md:block text-left">
                      <p className="text-sm font-medium">{user.firstName} {user.lastName}</p>
                      <div className="flex items-center">
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                        {getRoleBadge()}
                      </div>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end">
                  <DropdownMenuItem onClick={() => navigate('/profile')}>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/settings')}>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <div className="flex items-center space-x-2">
              <Button variant="ghost" onClick={() => navigate('/login')}>
                Login
              </Button>
              <Button onClick={() => navigate('/register')} className="btn-hero">
                Get Started
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;