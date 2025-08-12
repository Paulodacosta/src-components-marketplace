import React from 'react';
import { NavLink } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { List, PlusCircle, ShoppingBag, Search, Star } from 'lucide-react';

const MarketplaceNav = () => {
  const navItems = [
    { to: "/marketplace", label: "Tous les articles", icon: <List className="h-4 w-4 mr-2" /> },
    // { to: "/marketplace/trades", label: "Tous les échanges", icon: <Repeat className="h-4 w-4 mr-2" /> }, // Example for trades
    { to: "/marketplace/search", label: "Rechercher", icon: <Search className="h-4 w-4 mr-2" /> },
    { to: "/marketplace/mes-annonces", label: "Mes annonces", icon: <ShoppingBag className="h-4 w-4 mr-2" /> },
    { to: "/marketplace/boosted", label: "Boostés", icon: <Star className="h-4 w-4 mr-2" /> },
  ];

  return (
    <div className="mb-8 p-4 bg-card rounded-xl shadow-lg border border-border">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <nav className="flex flex-wrap gap-2">
          {navItems.map((item) => (
            <Button key={item.to} variant="ghost" asChild>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors
                  ${isActive ? 'bg-primary text-primary-foreground' : 'hover:bg-accent hover:text-accent-foreground'}`
                }
              >
                {item.icon}
                {item.label}
              </NavLink>
            </Button>
          ))}
        </nav>
        <Button asChild className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-md hover:shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105">
          <NavLink to="/marketplace/nouveau">
            <PlusCircle className="h-5 w-5 mr-2" />
            Créer une annonce
          </NavLink>
        </Button>
      </div>
    </div>
  );
};

export default MarketplaceNav;