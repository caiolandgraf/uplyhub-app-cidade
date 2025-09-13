"use client";

import { Search, User, Menu } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  userCoins?: number;
  userName?: string;
}

export default function Header({
  userCoins = 150,
  userName = "Usuário",
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Title */}
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-primary-600 sm:text-2xl">
              UplyHub
            </h1>
          </div>

          {/* Search Bar - Hidden on mobile, shown on desktop */}
          <div className="hidden md:flex items-center flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Buscar serviços..."
                className="w-full pl-10 pr-4 py-2 border text-gray-900 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-base"
              />
            </div>
          </div>

          {/* Right Section - Coins and Profile */}
          <div className="flex items-center space-x-3">
            {/* Coins Display */}
            <div className="flex items-center bg-primary-50 rounded-full px-3 py-1.5 sm:px-4 sm:py-2">
              <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center mr-2">
                <span className="text-white text-xs font-bold">₹</span>
              </div>
              <span className="text-primary-700 font-semibold text-sm sm:text-base">
                {userCoins.toLocaleString()}
              </span>
            </div>

            {/* Profile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors"
              aria-label="Menu do perfil"
            >
              <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <span className="hidden sm:block text-gray-700 font-medium">
                {userName}
              </span>
              <Menu className="w-4 h-4 text-gray-600 sm:hidden" />
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Buscar serviços..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-base"
            />
          </div>
        </div>
      </div>

      {/* Profile Dropdown Menu */}
      {isMenuOpen && (
        <div className="absolute right-0 top-16 w-64 bg-white shadow-lg border border-gray-200 rounded-lg mr-4 z-50">
          <div className="py-2">
            <div className="px-4 py-3 border-b border-gray-100">
              <p className="text-sm text-gray-600">Logado como</p>
              <p className="text-base font-medium text-gray-900">{userName}</p>
            </div>
            <button className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700 flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span>Meu Perfil</span>
            </button>
            <button className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700 flex items-center space-x-2">
              <span>⚙️</span>
              <span>Configurações</span>
            </button>
            <button className="w-full text-left px-4 py-2 hover:bg-gray-50 text-red-600 flex items-center space-x-2">
              <span>🚪</span>
              <span>Sair</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
