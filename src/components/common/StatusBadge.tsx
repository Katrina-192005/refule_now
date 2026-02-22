import React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: 'pending' | 'confirmed' | 'assigned' | 'out-for-delivery' | 'delivered' | 'cancelled';
  className?: string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'pending':
        return {
          variant: 'secondary' as const,
          className: 'status-pending',
          label: 'Pending'
        };
      case 'confirmed':
        return {
          variant: 'default' as const,
          className: 'status-confirmed',
          label: 'Confirmed'
        };
      case 'assigned':
        return {
          variant: 'default' as const,
          className: 'status-confirmed',
          label: 'Assigned'
        };
      case 'out-for-delivery':
        return {
          variant: 'default' as const,
          className: 'status-confirmed',
          label: 'Out for Delivery'
        };
      case 'delivered':
        return {
          variant: 'default' as const,
          className: 'status-delivered',
          label: 'Delivered'
        };
      case 'cancelled':
        return {
          variant: 'destructive' as const,
          className: 'status-cancelled',
          label: 'Cancelled'
        };
      default:
        return {
          variant: 'secondary' as const,
          className: 'status-pending',
          label: status
        };
    }
  };

  const config = getStatusConfig();

  return (
    <Badge 
      variant={config.variant} 
      className={cn(config.className, className)}
    >
      {config.label}
    </Badge>
  );
};

export default StatusBadge;