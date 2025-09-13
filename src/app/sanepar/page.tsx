"use client";

import Header from "@/components/Header";
import { ArrowLeft, Download, Droplets } from "lucide-react";
import Link from "next/link";

export default function SaneparPage() {
  const faturaDados = {
    cliente: "Maria Silva",
    endereco: "Rua das Flores, 123 - Centro",
    numero: "98765432101",
    vencimento: new Date("2025-10-20"),
    valor: 89.45,
    consumo: 18,
    periodo: "AGO/2025",
    historico: [
      { mes: "JUN/25", consumo: 15, valor: 78.9 },
      { mes: "JUL/25", consumo: 20, valor: 95.3 },
      { mes: "AGO/25", consumo: 18, valor: 89.45 },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userCoins={150} userName="Maria Silva" />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header da página */}
        <div className="flex items-center mb-6">
          <Link href="/" className="mr-4">
            <ArrowLeft className="w-6 h-6 text-gray-600 hover:text-gray-800" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center">
              💧 Sanepar - Água e Saneamento
            </h1>
            <p className="text-gray-600">
              Visualize sua conta de água e histórico
            </p>
          </div>
        </div>

        {/* Fatura Principal */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-1">
                Conta Atual
              </h2>
              <p className="text-sm text-gray-600">
                Referência: {faturaDados.periodo}
              </p>
            </div>
            <button className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors">
              <Download className="w-4 h-4" />
              <span>Baixar PDF</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="font-medium text-gray-700 mb-3">
                Dados do Cliente
              </h3>
              <div className="space-y-2 text-sm text-gray-900">
                <p>
                  <span className="font-semibold">Nome:</span>{" "}
                  {faturaDados.cliente}
                </p>
                <p>
                  <span className="font-semibold">Endereço:</span>{" "}
                  {faturaDados.endereco}
                </p>
                <p>
                  <span className="font-semibold">Nº Cliente:</span>{" "}
                  {faturaDados.numero}
                </p>
              </div>
            </div>
            <div>
              <h3 className="font-medium text-gray-700 mb-3">Dados da Conta</h3>
              <div className="space-y-2 text-sm text-gray-900">
                <p>
                  <span className="font-semibold">Vencimento:</span>{" "}
                  {faturaDados.vencimento.toLocaleDateString("pt-BR")}
                </p>
                <p>
                  <span className="font-semibold">Consumo:</span>{" "}
                  {faturaDados.consumo} m³
                </p>
                <div className="text-2xl font-bold text-blue-600 mt-2">
                  R$ {faturaDados.valor.toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-lg font-medium transition-colors">
              Pagar Online
            </button>
            <button className="flex-1 border border-blue-500 text-blue-600 hover:bg-blue-50 py-3 px-4 rounded-lg font-medium transition-colors">
              Parcelar Conta
            </button>
            <button className="flex-1 border border-gray-300 text-gray-700 hover:bg-gray-50 py-3 px-4 rounded-lg font-medium transition-colors">
              Débito Automático
            </button>
          </div>
        </div>

        {/* Histórico de Consumo */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Histórico de Consumo
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 text-sm font-medium text-gray-600">
                    Período
                  </th>
                  <th className="text-right py-3 text-sm font-medium text-gray-600">
                    Consumo (m³)
                  </th>
                  <th className="text-right py-3 text-sm font-medium text-gray-600">
                    Valor (R$)
                  </th>
                </tr>
              </thead>
              <tbody>
                {faturaDados.historico.map((item, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="py-3 text-sm text-gray-800">{item.mes}</td>
                    <td className="py-3 text-sm text-gray-800 text-right">
                      {item.consumo}
                    </td>
                    <td className="py-3 text-sm text-gray-800 text-right">
                      R$ {item.valor.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Qualidade da Água */}
        <div className="bg-blue-50 rounded-xl border border-blue-200 p-6 mb-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">
            <Droplets className="w-5 h-5 inline mr-2" />
            Qualidade da Água na sua Região
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">✓</div>
              <div className="text-sm font-medium text-gray-700">
                pH Adequado
              </div>
              <div className="text-xs text-gray-600">7.2</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">✓</div>
              <div className="text-sm font-medium text-gray-700">
                Cloro Residual
              </div>
              <div className="text-xs text-gray-600">0.8 mg/L</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">✓</div>
              <div className="text-sm font-medium text-gray-700">Turbidez</div>
              <div className="text-xs text-gray-600">0.3 uT</div>
            </div>
          </div>
        </div>

        {/* Dicas de Economia */}
        <div className="bg-green-50 rounded-xl border border-green-200 p-6">
          <h3 className="text-lg font-semibold text-green-800 mb-3">
            💧 Dicas para Economizar Água
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="text-sm text-green-700">
              • Feche a torneira ao escovar os dentes • Conserte vazamentos
              rapidamente • Use regador ao invés de mangueira
            </div>
            <div className="text-sm text-green-700">
              • Reutilize água da chuva • Tome banhos mais curtos • Lave roupas
              com carga completa
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
