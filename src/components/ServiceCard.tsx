"use client";

import { cn } from "@/lib/utils";

interface ServiceCardProps {
  title: string;
  icon: React.ReactNode;
  description?: string;
  color?: "blue" | "green" | "red" | "yellow" | "purple" | "orange";
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

export default function ServiceCard({
  title,
  icon,
  description,
  color = "blue",
  onClick,
  className,
  disabled = false,
}: ServiceCardProps) {
  const colorClasses = {
    blue: "bg-blue-50 border-blue-200 hover:bg-blue-100 text-blue-800",
    green: "bg-green-50 border-green-200 hover:bg-green-100 text-green-800",
    red: "bg-red-50 border-red-200 hover:bg-red-100 text-red-800",
    yellow:
      "bg-yellow-50 border-yellow-200 hover:bg-yellow-100 text-yellow-800",
    purple:
      "bg-purple-50 border-purple-200 hover:bg-purple-100 text-purple-800",
    orange:
      "bg-orange-50 border-orange-200 hover:bg-orange-100 text-orange-800",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "w-full p-4 sm:p-6 rounded-xl border-2 transition-all duration-200",
        "focus:ring-4 focus:ring-opacity-50 focus:outline-none",
        disabled
          ? "bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed"
          : colorClasses[color],
        disabled ? "" : "hover:shadow-md hover:scale-105 active:scale-95",
        className
      )}
      aria-label={title}
    >
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="text-3xl sm:text-4xl mb-1">{icon}</div>
        <h3 className="font-semibold text-base sm:text-lg leading-tight">
          {title}
        </h3>
        {description && (
          <p className="text-xs sm:text-sm opacity-80 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </button>
  );
}
