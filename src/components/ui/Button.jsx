import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';

const Button = React.forwardRef(({
    className,
    variant = 'default',
    size = 'default',
    asChild = false,
    isLoading = false,
    children,
    ...props
}, ref) => {
    const Comp = asChild ? Link : 'button';

    const variants = {
        default: 'bg-primary-600 text-white hover:bg-primary-700 shadow-sm focus-visible:ring-primary-500',
        outline: 'border border-gray-300 bg-transparent hover:bg-gray-50 text-gray-700 focus-visible:ring-gray-500',
        ghost: 'hover:bg-gray-100 hover:text-gray-900 text-gray-600',
        secondary: 'bg-primary-50 text-primary-900 hover:bg-primary-100',
        link: 'text-primary-600 underline-offset-4 hover:underline',
    };

    const sizes = {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8 text-base',
        icon: 'h-10 w-10',
    };

    return (
        <Comp
            className={cn(
                'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
                variants[variant],
                sizes[size],
                className
            )}
            ref={ref}
            {...props}
        >
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {children}
        </Comp>
    );
});

Button.displayName = 'Button';

export { Button };
