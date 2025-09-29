import { useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Home, Search, Calendar, User, Sun, Moon, Plus, MapPin, Star, Heart } from "lucide-react";

// Import generated images
import luxuryApartment from '@assets/generated_images/Luxury_apartment_exterior_f7ee9db6.png';
import studioInterior from '@assets/generated_images/Studio_apartment_interior_f888333b.png';
import familyHouse from '@assets/generated_images/Family_house_exterior_78f33a0a.png';

function MockPropertyCard({ title, price, location, image, amenities }: any) {
  return (
    <Card className="overflow-hidden hover-elevate cursor-pointer">
      <div className="relative aspect-[3/2] overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <Button size="icon" variant="secondary" className="absolute top-3 right-3 w-8 h-8">
          <Heart className="w-4 h-4 text-muted-foreground" />
        </Button>
        <div className="absolute bottom-3 left-3">
          <Badge variant="secondary" className="bg-white/90 text-black font-semibold">
            ${price}/night
          </Badge>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="font-semibold text-foreground truncate">{title}</h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
              <MapPin className="w-3 h-3" />
              <span className="truncate">{location}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 ml-2">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">4.8</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          Beautiful property with modern amenities and stunning views.
        </p>
        <div className="flex flex-wrap gap-1">
          {amenities.slice(0, 3).map((amenity: string) => (
            <Badge key={amenity} variant="outline" className="text-xs">
              {amenity}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState('browse');
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState(null);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
    console.log('Theme toggled to:', newTheme);
  };

  const mockProperties = [
    {
      id: '1',
      title: 'Modern Luxury Apartment',
      price: 120,
      location: 'San Francisco',
      image: luxuryApartment,
      amenities: ['WiFi', 'AC', 'Parking', 'Pool', 'Gym'],
    },
    {
      id: '2',
      title: 'Cozy Studio Downtown',
      price: 85,
      location: 'San Francisco',
      image: studioInterior,
      amenities: ['WiFi', 'Kitchen', 'Balcony'],
    },
    {
      id: '3',
      title: 'Family House with Garden',
      price: 200,
      location: 'Los Angeles',
      image: familyHouse,
      amenities: ['WiFi', 'Garden', 'Parking'],
    },
  ];

  const navItems = [
    { id: 'browse', label: 'Browse', icon: Search },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const handleLogin = () => {
    setUser({ name: 'John Doe', role: 'renter', email: 'john@example.com' });
    console.log('User logged in');
  };

  const handleLogout = () => {
    setUser(null);
    console.log('User logged out');
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className={`min-h-screen bg-background ${theme === 'dark' ? 'dark' : ''}`}>
          {/* Navigation */}
          <nav className="flex items-center justify-between p-4 border-b bg-background/95 backdrop-blur sticky top-0 z-40">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Home className="w-6 h-6 text-primary" />
                <span className="text-xl font-bold text-foreground">PropertyRental</span>
              </div>
              
              <div className="hidden md:flex items-center gap-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Button
                      key={item.id}
                      variant={activeTab === item.id ? 'default' : 'ghost'}
                      onClick={() => {
                        setActiveTab(item.id);
                        console.log('Tab changed to:', item.id);
                      }}
                      className="flex items-center gap-2"
                      data-testid={`nav-${item.id}`}
                    >
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </Button>
                  );
                })}
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon" onClick={toggleTheme} data-testid="button-theme-toggle">
                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </Button>
              
              {user ? (
                <div className="flex items-center gap-2">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <Button variant="outline" onClick={handleLogout}>
                    Sign Out
                  </Button>
                </div>
              ) : (
                <Button onClick={handleLogin} data-testid="button-sign-in">
                  Sign In
                </Button>
              )}
            </div>
          </nav>

          {/* Main Content */}
          <main className="container mx-auto px-4 py-6">
            {activeTab === 'browse' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-foreground">Find Your Perfect Stay</h1>
                    <p className="text-muted-foreground">
                      Discover amazing properties for rent around the world
                    </p>
                  </div>
                  {user?.role === 'host' && (
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Property
                    </Button>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockProperties.map((property) => (
                    <MockPropertyCard key={property.id} {...property} />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'bookings' && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold text-foreground">My Bookings</h1>
                <Card>
                  <CardContent className="p-12 text-center">
                    <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-foreground mb-2">No bookings yet</h3>
                    <p className="text-muted-foreground">
                      Your bookings will appear here once you start making reservations
                    </p>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold text-foreground">Profile</h1>
                {user ? (
                  <Card>
                    <CardHeader>
                      <CardTitle>Personal Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-4">
                        <Avatar className="w-16 h-16">
                          <AvatarFallback className="text-xl">{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="text-xl font-semibold">{user.name}</h3>
                          <Badge>{user.role}</Badge>
                        </div>
                      </div>
                      <p className="text-muted-foreground">{user.email}</p>
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <User className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-foreground mb-2">Sign in required</h3>
                      <p className="text-muted-foreground mb-4">
                        Please sign in to view your profile
                      </p>
                      <Button onClick={handleLogin}>Sign In</Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </main>

          {/* Mobile Bottom Navigation */}
          <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t z-40">
            <div className="grid grid-cols-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <Button
                    key={item.id}
                    variant="ghost"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex flex-col gap-1 h-16 rounded-none ${
                      isActive ? 'text-primary bg-primary/10' : 'text-muted-foreground'
                    }`}
                    data-testid={`mobile-nav-${item.id}`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs">{item.label}</span>
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;