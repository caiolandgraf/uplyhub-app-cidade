"use client";

import Header from "@/components/Header";
import ProgressBar from "@/components/ProgressBar";
import { User, Mail, Coins, Calendar } from "lucide-react";

// Mock data - será substituído pela integração com Prisma
const mockUser = {
  id: "1",
  name: "Maria Silva",
  email: "maria.silva@email.com",
  coins: 150,
  createdAt: new Date("2024-01-15"),
};

const mockMetas = [
  {
    id: "1",
    type: "health" as const,
    current: 3,
    target: 10,
  },
  {
    id: "2",
    type: "tree" as const,
    current: 2,
    target: 5,
  },
];

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header userCoins={mockUser.coins} userName={mockUser.name} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Meu Perfil</h1>
          <p className="text-gray-600">
            Gerencie suas informações e acompanhe seu progresso
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* User Info Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-xl font-semibold text-gray-800">
                  {mockUser.name}
                </h2>
                <p className="text-gray-600">{mockUser.email}</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Coins className="w-5 h-5 text-primary-600" />
                    <span className="font-medium text-gray-700">
                      Moedas Virtuais
                    </span>
                  </div>
                  <span className="text-lg font-bold text-primary-600">
                    {mockUser.coins}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-gray-600" />
                    <span className="font-medium text-gray-700">
                      Membro desde
                    </span>
                  </div>
                  <span className="text-sm text-gray-600">
                    {mockUser.createdAt.toLocaleDateString("pt-BR")}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-gray-600" />
                    <span className="font-medium text-gray-700">Status</span>
                  </div>
                  <span className="text-sm text-green-600 font-medium">
                    Ativo
                  </span>
                </div>
              </div>

              <button className="w-full mt-6 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-medium transition-colors">
                Editar Perfil
              </button>
            </div>
          </div>

          {/* Progress and Stats */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {/* Progress Section */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Progresso das Metas
                </h3>
                <div className="space-y-4">
                  {mockMetas.map((meta) => (
                    <ProgressBar
                      key={meta.id}
                      current={meta.current}
                      target={meta.target}
                      type={meta.type}
                    />
                  ))}
                </div>
              </div>

              {/* Stats Cards */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Estatísticas
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 text-center">
                    <div className="text-2xl font-bold text-blue-600 mb-1">
                      5
                    </div>
                    <div className="text-sm text-gray-600">
                      Metas Concluídas
                    </div>
                  </div>
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 text-center">
                    <div className="text-2xl font-bold text-green-600 mb-1">
                      12
                    </div>
                    <div className="text-sm text-gray-600">
                      Árvores Plantadas
                    </div>
                  </div>
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 text-center">
                    <div className="text-2xl font-bold text-purple-600 mb-1">
                      8
                    </div>
                    <div className="text-sm text-gray-600">
                      Cupons Resgatados
                    </div>
                  </div>
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 text-center">
                    <div className="text-2xl font-bold text-orange-600 mb-1">
                      30
                    </div>
                    <div className="text-sm text-gray-600">Dias Ativos</div>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Atividades Recentes
                </h3>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="p-4 space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                      <span className="text-xl">🌳</span>
                      <div>
                        <p className="font-medium text-gray-800">
                          Árvore plantada
                        </p>
                        <p className="text-sm text-gray-600">
                          Ganhou 25 moedas • Hoje
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                      <span className="text-xl">🏃‍♂️</span>
                      <div>
                        <p className="font-medium text-gray-800">
                          Meta de exercício atingida
                        </p>
                        <p className="text-sm text-gray-600">
                          Ganhou 15 moedas • Ontem
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
                      <span className="text-xl">🎫</span>
                      <div>
                        <p className="font-medium text-gray-800">
                          Cupom resgatado
                        </p>
                        <p className="text-sm text-gray-600">
                          Farmácia Central • 2 dias atrás
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
