import { Slot } from '@radix-ui/react-slot';
import { cn } from './utils';

const VARIANTS = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 border-transparent',
  secondary: 'bg-white text-blue-600 border border-blue-600 hover:bg-blue-50',
  outline: 'bg-transparent text-blue-600 border border-blue-600 hover:bg-blue-50',
  ghost: 'bg-transparent text-gray-700 hover:bg-gray-100',
};

const SIZES = {
  sm: 'px-2 py-1 text-sm',
  md: 'px-3 py-2 text-sm',
  lg: 'px-4 py-3 text-base',
};

function Button({ className, asChild = false, children, variant = 'primary', size = 'md', ...props }) {
  const Comp = asChild ? Slot : 'button';

  const base = 'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';
  const variantCls = VARIANTS[variant] ?? VARIANTS.primary;
  const sizeCls = SIZES[size] ?? SIZES.md;

  return (
    <Comp className={cn(base, variantCls, sizeCls, className)} {...props}>
      {children}
    </Comp>
  );
}

export { Button };
