import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Fuel, 
  Truck, 
  Shield, 
  Clock, 
  Star, 
  CheckCircle,
  Zap,
  Users,
  BarChart3,
  ArrowRight
} from 'lucide-react';

const Landing = () => {
  const features = [
    {
      icon: <Fuel className="h-8 w-8 text-primary" />,
      title: "Multiple Gas Types",
      description: "LPG, Commercial, and Industrial cylinders available"
    },
    {
      icon: <Truck className="h-8 w-8 text-secondary" />,
      title: "Fast Delivery",
      description: "Same-day delivery with real-time tracking"
    },
    {
      icon: <Shield className="h-8 w-8 text-success" />,
      title: "Safety First",
      description: "All safety standards met with certified personnel"
    },
    {
      icon: <Clock className="h-8 w-8 text-accent" />,
      title: "24/7 Emergency",
      description: "Emergency booking available round the clock"
    }
  ];

  const stats = [
    { label: "Happy Customers", value: "10,000+", icon: <Users className="h-5 w-5" /> },
    { label: "Delivered Orders", value: "50,000+", icon: <CheckCircle className="h-5 w-5" /> },
    { label: "Delivery Partners", value: "200+", icon: <Truck className="h-5 w-5" /> },
    { label: "Cities Covered", value: "25+", icon: <BarChart3 className="h-5 w-5" /> }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-primary-light/20 to-secondary-light/20">
        <div className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  <Zap className="w-3 h-3 mr-1" />
                  Industrial Gas Solutions
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Professional{" "}
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Gas Delivery
                  </span>{" "}
                  Made Simple
                </h1>
                <p className="text-lg text-muted-foreground max-w-md">
                  Book, track, and manage your LPG cylinder deliveries with our modern platform. 
                  Fast, safe, and reliable service for homes and businesses.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="btn-hero">
                  <Link to="/register">
                    Start Booking <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/login">
                    Sign In
                  </Link>
                </Button>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="ml-2 text-sm font-medium">4.9/5 Rating</span>
                </div>
                <div className="h-4 w-px bg-border" />
                <span className="text-sm text-muted-foreground">Trusted by 10,000+ customers</span>
              </div>
            </div>

            <div className="relative">
              <div className="card-elegant p-8 backdrop-blur-sm">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Quick Booking</h3>
                    <Badge className="status-confirmed">Available</Badge>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <Fuel className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">14.2kg LPG Cylinder</p>
                        <p className="text-sm text-muted-foreground">Domestic use</p>
                      </div>
                      <div className="ml-auto text-right">
                        <p className="font-bold">₹850</p>
                        <p className="text-xs text-muted-foreground">Inc. delivery</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <Clock className="h-5 w-5 text-secondary" />
                      <div>
                        <p className="font-medium">Same-day delivery</p>
                        <p className="text-sm text-muted-foreground">Within 4 hours</p>
                      </div>
                    </div>
                  </div>
                  
                  <Button className="w-full btn-secondary">
                    Book Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center dashboard-card">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-center mb-2 text-primary">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Why Choose <span className="text-primary">RefuelNow</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We provide comprehensive gas delivery solutions with modern technology and exceptional service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="card-elegant text-center group">
                <CardHeader>
                  <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-white/90">
              Join thousands of satisfied customers who trust RefuelNow for their gas delivery needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="btn-secondary">
                <Link to="/register">
                  Create Account
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-primary">
                <Link to="/demo">
                  View Demo
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;