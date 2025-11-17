import * as React from "react"
import { cn } from "../../lib/utils"

interface CustomTabsProps {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}

interface CustomTabsListProps {
  children: React.ReactNode;
  className?: string;
}

interface CustomTabsTriggerProps {
  value: string;
  children: React.ReactNode;
  className?: string;
  isActive?: boolean;
  onClick?: () => void;
}

interface CustomTabsContentProps {
  value: string;
  activeValue?: string;
  children: React.ReactNode;
  className?: string;
}

const CustomTabs: React.FC<CustomTabsProps> = ({ 
  defaultValue = "", 
  value, 
  onValueChange, 
  children, 
  className 
}) => {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const activeValue = value !== undefined ? value : internalValue;

  const handleValueChange = (newValue: string) => {
    if (value === undefined) {
      setInternalValue(newValue);
    }
    onValueChange?.(newValue);
  };

  return (
    <div className={cn("w-full", className)}>
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as React.ReactElement<any>, {
            activeValue,
            onValueChange: handleValueChange
          });
        }
        return child;
      })}
    </div>
  );
};

const CustomTabsList: React.FC<CustomTabsListProps> = ({ children, className }) => {
  return (
    <div
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-[20px] bg-[#f9f9f9] p-1 border border-solid border-[#e8e8e8]",
        className
      )}
    >
      {children}
    </div>
  );
};

const CustomTabsTrigger: React.FC<CustomTabsTriggerProps> = ({ 
  value, 
  children, 
  className,
  isActive,
  onClick 
}) => {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-[16px] px-4 py-2 text-sm font-medium tracking-[-0.28px] ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#144796] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        isActive
          ? "bg-white text-black shadow-sm"
          : "text-gray-600 hover:bg-white/50",
        className
      )}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

const CustomTabsContent: React.FC<CustomTabsContentProps> = ({ 
  value, 
  activeValue, 
  children, 
  className 
}) => {
  if (activeValue !== value) return null;
  
  return (
    <div
      className={cn(
        "mt-6 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#144796] focus-visible:ring-offset-2",
        className
      )}
    >
      {children}
    </div>
  );
};

export { CustomTabs, CustomTabsList, CustomTabsTrigger, CustomTabsContent };