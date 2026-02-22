import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Home, ArrowLeft, Search } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto">
        <Card className="dashboard-card text-center">
          <CardHeader>
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-10 w-10 text-muted-foreground" />
            </div>
            <CardTitle className="text-3xl">404</CardTitle>
            <CardTitle className="text-xl">Page Not Found</CardTitle>
            <CardDescription>
              The page you're looking for doesn't exist or has been moved.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Don't worry, you can find your way back using the navigation below.
            </p>
            <div className="flex flex-col gap-2">
              <Button asChild className="btn-hero">
                <Link to="/">
                  <Home className="mr-2 h-4 w-4" />
                  Go Home
                </Link>
              </Button>
              <Button variant="outline" onClick={() => window.history.back()}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Go Back
              </Button>
            </div>
            
            <div className="pt-4 text-sm text-muted-foreground">
              <p>Common pages:</p>
              <div className="flex flex-wrap gap-2 mt-2">
                <Link to="/login" className="text-primary hover:underline">Login</Link>
                <span>•</span>
                <Link to="/register" className="text-primary hover:underline">Register</Link>
                <span>•</span>
                <Link to="/book" className="text-primary hover:underline">Book Gas</Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default NotFound;