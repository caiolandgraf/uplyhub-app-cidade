interface ProgressBarProps {
  current: number;
  target: number;
  type: "health" | "tree";
  className?: string;
}

export default function ProgressBar({
  current,
  target,
  type,
  className = "",
}: ProgressBarProps) {
  const percentage = Math.min((current / target) * 100, 100);

  const config = {
    health: {
      icon: "🏃‍♂️",
      label: "Meta de Saúde",
      bgColor: "bg-blue-100",
      fillColor: "bg-blue-500",
      textColor: "text-blue-700",
    },
    tree: {
      icon: "🌳",
      label: "Meta de Árvores",
      bgColor: "bg-green-100",
      fillColor: "bg-green-500",
      textColor: "text-green-700",
    },
  };

  const { icon, label, bgColor, fillColor, textColor } = config[type];

  return (
    <div
      className={`bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6 ${className}`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">{icon}</span>
          <h3 className="font-semibold text-gray-800 text-sm sm:text-base">
            {label}
          </h3>
        </div>
        <span className={`text-sm font-medium ${textColor}`}>
          {current}/{target}
        </span>
      </div>

      <div className={`w-full ${bgColor} rounded-full h-3 mb-2`}>
        <div
          className={`h-3 ${fillColor} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="flex justify-between items-center text-xs text-gray-600">
        <span>{percentage.toFixed(0)}% concluído</span>
        {current >= target && (
          <span className="text-green-600 font-medium flex items-center">
            ✓ Meta atingida!
          </span>
        )}
      </div>
    </div>
  );
}
