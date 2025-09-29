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

function MockPropertyCard({ title, price, location, image, amenities, rating, reviews, host }: any) {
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
            <span className="text-sm font-medium">{rating}</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mb-2">
          Hosted by {host}
        </p>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          Beautiful property with modern amenities and stunning views. Perfect for your next getaway!
        </p>
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1">
            {amenities.slice(0, 2).map((amenity: string) => (
              <Badge key={amenity} variant="outline" className="text-xs">
                {amenity}
              </Badge>
            ))}
            {amenities.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{amenities.length - 2}
              </Badge>
            )}
          </div>
          <span className="text-xs text-muted-foreground">
            {reviews} reviews
          </span>
        </div>
      </div>
    </Card>
  );
}

function MockBookingCard({ property, location, checkIn, checkOut, guests, total, status, image, host }: any) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'completed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex gap-4">
          <div className="w-24 h-24 overflow-hidden rounded-lg flex-shrink-0">
            <img src={image} alt={property} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-foreground">{property}</h3>
                <p className="text-sm text-muted-foreground">{location}</p>
                <p className="text-sm text-muted-foreground">Hosted by {host}</p>
              </div>
              <Badge className={getStatusColor(status)}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Badge>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
              <span>{checkIn} - {checkOut}</span>
              <span>{guests} guests</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold">${total} total</span>
              <Button variant="outline" size="sm">
                View Details
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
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
      location: 'San Francisco, CA',
      image: luxuryApartment,
      amenities: ['WiFi', 'AC', 'Parking', 'Pool', 'Gym'],
      rating: 4.9,
      reviews: 127,
      host: 'Sarah Chen',
    },
    {
      id: '2',
      title: 'Cozy Studio Downtown',
      price: 85,
      location: 'San Francisco, CA',
      image: studioInterior,
      amenities: ['WiFi', 'Kitchen', 'Balcony'],
      rating: 4.7,
      reviews: 89,
      host: 'Mike Johnson',
    },
    {
      id: '3',
      title: 'Family House with Garden',
      price: 200,
      location: 'Los Angeles, CA',
      image: familyHouse,
      amenities: ['WiFi', 'Garden', 'Parking'],
      rating: 4.8,
      reviews: 156,
      host: 'Emma Wilson',
    },
    {
      id: '4',
      title: 'Beachfront Villa',
      price: 350,
      location: 'Miami, FL',
      image: luxuryApartment,
      amenities: ['WiFi', 'Beach Access', 'Pool', 'Hot Tub'],
      rating: 5.0,
      reviews: 203,
      host: 'Carlos Rodriguez',
    },
    {
      id: '5',
      title: 'Mountain Cabin Retreat',
      price: 95,
      location: 'Aspen, CO',
      image: familyHouse,
      amenities: ['WiFi', 'Fireplace', 'Hot Tub', 'Ski Access'],
      rating: 4.6,
      reviews: 78,
      host: 'Jennifer Park',
    },
    {
      id: '6',
      title: 'Urban Loft',
      price: 110,
      location: 'New York, NY',
      image: studioInterior,
      amenities: ['WiFi', 'Gym', 'Roof Deck', 'Laundry'],
      rating: 4.5,
      reviews: 94,
      host: 'David Kim',
    },
  ];

  const mockBookings = [
    {
      id: '1',
      property: 'Modern Luxury Apartment',
      location: 'San Francisco, CA',
      checkIn: '2025-02-15',
      checkOut: '2025-02-18',
      guests: 2,
      total: 360,
      status: 'confirmed',
      image: luxuryApartment,
      host: 'Sarah Chen',
    },
    {
      id: '2',
      property: 'Beachfront Villa',
      location: 'Miami, FL',
      checkIn: '2025-03-10',
      checkOut: '2025-03-15',
      guests: 4,
      total: 1750,
      status: 'pending',
      image: luxuryApartment,
      host: 'Carlos Rodriguez',
    },
    {
      id: '3',
      property: 'Mountain Cabin Retreat',
      location: 'Aspen, CO',
      checkIn: '2025-01-20',
      checkOut: '2025-01-25',
      guests: 6,
      total: 475,
      status: 'completed',
      image: familyHouse,
      host: 'Jennifer Park',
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
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-foreground">My Bookings</h1>
                    <p className="text-muted-foreground">
                      Manage your property reservations
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="secondary">3 Active</Badge>
                    <Badge variant="outline">1 Pending</Badge>
                  </div>
                </div>
                
                {user ? (
                  <div className="space-y-4">
                    {mockBookings.map((booking) => (
                      <MockBookingCard key={booking.id} {...booking} />
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-foreground mb-2">Sign in to view bookings</h3>
                      <p className="text-muted-foreground mb-4">
                        Please sign in to see your reservations
                      </p>
                      <Button onClick={handleLogin}>Sign In</Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold text-foreground">Profile</h1>
                {user ? (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <Card className="lg:col-span-2">
                      <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="flex items-center gap-4">
                          <Avatar className="w-20 h-20">
                            <AvatarFallback className="text-2xl">{user.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="text-xl font-semibold">{user.name}</h3>
                            <Badge className="mt-1">{user.role === 'host' ? 'Property Host' : 'Guest'}</Badge>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <span>{user.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <span>Member since January 2025</span>
                          </div>
                        </div>
                        <div className="pt-4 border-t">
                          <h4 className="font-medium text-foreground mb-2">About</h4>
                          <p className="text-muted-foreground">
                            {user.role === 'host' 
                              ? 'Passionate about providing exceptional hospitality experiences. I love sharing my properties with travelers from around the world.'
                              : 'Love exploring new places and experiencing different cultures through unique accommodations.'
                            }
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <div className="space-y-6">
                      <Card>
                        <CardHeader>
                          <CardTitle>Quick Stats</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-1 mb-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-2xl font-bold text-foreground">4.9</span>
                            </div>
                            <p className="text-sm text-muted-foreground">Average Rating</p>
                          </div>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Total Bookings</span>
                              <span className="font-medium text-foreground">47</span>
                            </div>
                            {user.role === 'host' && (
                              <>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Properties</span>
                                  <span className="font-medium text-foreground">3</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Response Rate</span>
                                  <span className="font-medium text-foreground">98%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Total Earnings</span>
                                  <span className="font-medium text-foreground">$12,840</span>
                                </div>
                              </>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                      
                      {user.role === 'host' && (
                        <Card>
                          <CardHeader>
                            <CardTitle>Recent Activity</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <div className="text-sm">
                              <p className="font-medium">New booking request</p>
                              <p className="text-muted-foreground">Luxury Apartment - 2 hours ago</p>
                            </div>
                            <div className="text-sm">
                              <p className="font-medium">Review received</p>
                              <p className="text-muted-foreground">5 stars from Mike - Yesterday</p>
                            </div>
                            <div className="text-sm">
                              <p className="font-medium">Booking confirmed</p>
                              <p className="text-muted-foreground">Villa Miami - 2 days ago</p>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </div>
                  </div>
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