import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PromoCode } from '@/types';
import { Tag, Calendar, Percent, IndianRupee } from 'lucide-react';

interface PromotionCardProps {
  promotion: PromoCode;
  onApply?: (code: string) => void;
  isApplied?: boolean;
}

const PromotionCard: React.FC<PromotionCardProps> = ({ 
  promotion, 
  onApply, 
  isApplied = false 
}) => {
  const isExpired = new Date(promotion.validUntil) < new Date();
  const isActive = promotion.isActive && !isExpired;

  return (
    <Card className={`dashboard-card border-l-4 ${
      isActive ? 'border-l-primary' : 'border-l-muted'
    }`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <Tag className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-sm">{promotion.code}</p>
              <Badge 
                variant={isActive ? 'default' : 'secondary'} 
                className="text-xs"
              >
                {isActive ? 'Active' : isExpired ? 'Expired' : 'Inactive'}
              </Badge>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-primary font-bold">
              {promotion.discountType === 'percentage' ? (
                <>
                  <Percent className="h-3 w-3" />
                  <span>{promotion.discountValue}%</span>
                </>
              ) : (
                <>
                  <IndianRupee className="h-3 w-3" />
                  <span>{promotion.discountValue}</span>
                </>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              {promotion.discountType === 'percentage' ? 'OFF' : 'OFF'}
            </p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {promotion.description}
        </p>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>Valid until {new Date(promotion.validUntil).toLocaleDateString()}</span>
          </div>
          
          {promotion.minOrderAmount > 0 && (
            <p className="text-xs text-muted-foreground">
              Min. order: ₹{promotion.minOrderAmount}
            </p>
          )}
          
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              Used {promotion.usedCount}/{promotion.usageLimit}
            </p>
            
            {onApply && isActive && !isApplied && (
              <Button 
                size="sm" 
                variant="outline" 
                onClick={() => onApply(promotion.code)}
                className="h-6 text-xs px-2"
              >
                Apply
              </Button>
            )}
            
            {isApplied && (
              <Badge variant="default" className="text-xs">
                Applied
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PromotionCard;