import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tag, MapPin, UserCircle, Clock, Repeat, Sparkles, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';

const ListingItemCard = ({ listing, isOwnerView = false }) => {
  if (!listing) return null;

  const {
    id,
    title,
    description,
    price,
    category,
    location,
    photos,
    type,
    created_at,
    profiles,
    boosted,
    trade_preferences,
    is_active
  } = listing;

  const formattedDate = new Date(created_at).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const placeholderImage = "https://via.placeholder.com/300x200.png?text=Pas+d'image";
  const imageUrl = photos && photos.length > 0 ? photos[0] : placeholderImage;

  const cardVariants = {
    rest: { scale: 1, boxShadow: "0px 4px 6px rgba(0,0,0,0.1)" },
    hover: { scale: 1.03, boxShadow: "0px 10px 15px rgba(0,0,0,0.15)" }
  };
  
  const boostOverlayVariants = {
    hidden: { opacity: 0, y: "100%" },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="rest"
      whileHover="hover"
      className="h-full flex flex-col"
    >
      <Card className={`overflow-hidden rounded-xl shadow-lg border ${boosted ? 'border-yellow-400 border-2 shadow-yellow-300/30' : 'border-border'} flex flex-col flex-grow relative transition-all duration-300 ease-in-out ${!is_active && isOwnerView ? 'opacity-60 bg-gray-100 dark:bg-gray-800' : 'bg-card'}`}>
        {boosted && (
          <motion.div 
            className="absolute top-0 right-0 bg-gradient-to-br from-yellow-400 to-amber-500 text-white px-3 py-1 text-xs font-bold rounded-bl-lg z-10 shadow-md flex items-center"
            initial="hidden"
            animate="visible"
            variants={boostOverlayVariants}
          >
            <Sparkles className="h-3 w-3 mr-1" /> Boosté
          </motion.div>
        )}
        {!is_active && isOwnerView && (
           <div className="absolute top-0 left-0 right-0 bottom-0 bg-black/30 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-white p-4 rounded-xl">
            <EyeOff className="h-12 w-12 mb-2" />
            <p className="font-semibold text-lg">Annonce masquée</p>
          </div>
        )}
        <CardHeader className="p-0 relative">
          <div className="aspect-[4/3] overflow-hidden">
            <img 
              src={imageUrl}
              alt={title || 'Article en vente'}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
             src="https://images.unsplash.com/photo-1697382609231-7e450af05fc4" />
          </div>
        </CardHeader>
        
        <CardContent className="p-4 flex-grow">
          <CardTitle className="text-lg font-semibold mb-1 leading-tight hover:text-primary transition-colors">
            <Link to={`/marketplace/annonce/${id}`}>{title}</Link>
          </CardTitle>
          
          <div className="flex items-center text-xs text-muted-foreground mb-2">
            <Clock className="h-3 w-3 mr-1" /> {formattedDate}
            {profiles && (
              <>
                <span className="mx-1">|</span> 
                <UserCircle className="h-3 w-3 mr-1" /> {profiles.username || 'Utilisateur'}
              </>
            )}
          </div>

          {type === 'sale' && price !== null && (
            <p className="text-xl font-bold text-primary mb-2">{price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}</p>
          )}
          {type === 'trade' && (
            <div className="text-sm text-emerald-600 dark:text-emerald-400 font-medium mb-2 flex items-center">
              <Repeat className="h-4 w-4 mr-1.5" /> Échange proposé
            </div>
          )}
          {type === 'trade' && trade_preferences && (
            <p className="text-xs text-muted-foreground mb-2 italic truncate">Recherche : {trade_preferences}</p>
          )}

          <CardDescription className="text-sm text-muted-foreground mb-3 h-10 overflow-hidden text-ellipsis">
            {description?.substring(0, 70)}{description?.length > 70 ? '...' : ''}
          </CardDescription>
          
          <div className="flex flex-wrap gap-2 text-xs mb-3">
            {category && (
              <span className="flex items-center bg-secondary text-secondary-foreground px-2 py-1 rounded-full">
                <Tag className="h-3 w-3 mr-1" /> {category}
              </span>
            )}
            {location && (
              <span className="flex items-center bg-muted text-muted-foreground px-2 py-1 rounded-full">
                <MapPin className="h-3 w-3 mr-1" /> {location}
              </span>
            )}
          </div>
        </CardContent>

        {!isOwnerView && (
          <CardFooter className="p-4 border-t border-border mt-auto">
            <Button asChild className="w-full bg-gradient-to-r from-primary to-emerald-600 hover:from-primary/90 hover:to-emerald-600/90 text-primary-foreground shadow-md hover:shadow-lg transition-all">
              <Link to={`/marketplace/annonce/${id}`}>
                Voir l'annonce
              </Link>
            </Button>
          </CardFooter>
        )}
      </Card>
    </motion.div>
  );
};

export default ListingItemCard;