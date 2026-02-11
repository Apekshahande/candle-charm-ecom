import { Truck } from 'lucide-react';

const AnnouncementBar = () => {
  return (
    <div className="bg-gradient-warm text-primary-foreground py-2 sticky top-0 z-50 border-b border-primary/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-2 text-sm font-light">
          <Truck className="w-4 h-4" />
          <span>Free Shipping on Orders Over ₹999</span>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;
