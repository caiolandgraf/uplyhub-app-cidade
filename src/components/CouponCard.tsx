"use client";

interface CouponCardProps {
  title: string;
  description: string;
  discount: number;
  validUntil: Date;
  coinsCost: number;
  onRedeem?: () => void;
}

export default function CouponCard({
  title,
  description,
  discount,
  validUntil,
  coinsCost,
  onRedeem,
}: CouponCardProps) {
  const isExpired = new Date() > validUntil;
  const formattedDate = validUntil.toLocaleDateString("pt-BR");

  return (
    <div
      className={`bg-white rounded-xl shadow-sm border-2 p-4 sm:p-6 transition-all duration-200 ${
        isExpired
          ? "border-gray-200 opacity-60"
          : "border-orange-200 hover:shadow-md"
      }`}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-800 text-base sm:text-lg mb-1">
            {title}
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
        </div>
        <div className="ml-3 text-right">
          <div
            className={`text-2xl font-bold ${
              isExpired ? "text-gray-400" : "text-orange-600"
            }`}
          >
            {discount}%
          </div>
          <div className="text-xs text-gray-500">OFF</div>
        </div>
      </div>

      <div className="flex justify-between items-center pt-3 border-t border-gray-100">
        <div className="text-sm text-gray-600">
          <span className="block">Válido até: {formattedDate}</span>
          <span className="block mt-1 font-medium text-primary-600">
            💰 {coinsCost} moedas
          </span>
        </div>

        <button
          onClick={onRedeem}
          disabled={isExpired}
          className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
            isExpired
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-orange-500 hover:bg-orange-600 text-white hover:shadow-md active:scale-95"
          }`}
          aria-label={`Resgatar cupom ${title}`}
        >
          {isExpired ? "Expirado" : "Resgatar"}
        </button>
      </div>
    </div>
  );
}
