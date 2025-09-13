"use client";

import Header from "@/components/Header";
import { ArrowLeft, Download } from "lucide-react";
import Link from "next/link";

export default function CopelPage() {
  const faturaDados = {
    cliente: "Maria Silva",
    endereco: "Rua das Flores, 123 - Centro",
    numero: "12345678901",
    vencimento: new Date("2025-10-15"),
    valor: 125.67,
    consumo: 285,
    periodo: "AGO/2025",
    historico: [
      { mes: "JUN/25", consumo: 278, valor: 121.45 },
      { mes: "JUL/25", consumo: 295, valor: 128.9 },
      { mes: "AGO/25", consumo: 285, valor: 125.67 },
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
              ⚡ Copel - Energia Elétrica
            </h1>
            <p className="text-gray-600">
              Visualize sua fatura e histórico de consumo
            </p>
          </div>
        </div>

        {/* Fatura Principal */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-1">
                Fatura Atual
              </h2>
              <p className="text-sm text-gray-600">
                Referência: {faturaDados.periodo}
              </p>
            </div>
            <button className="flex items-center space-x-2 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition-colors">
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
              <h3 className="font-medium text-gray-700 mb-3">
                Dados da Fatura
              </h3>
              <div className="space-y-2 text-sm text-gray-900">
                <p>
                  <span className="font-semibold">Vencimento:</span>{" "}
                  {faturaDados.vencimento.toLocaleDateString("pt-BR")}
                </p>
                <p>
                  <span className="font-semibold">Consumo:</span>{" "}
                  {faturaDados.consumo} kWh
                </p>
                <div className="text-2xl font-bold text-yellow-600 mt-2">
                  R$ {faturaDados.valor.toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-3 px-4 rounded-lg font-medium transition-colors">
              Pagar Online
            </button>
            <button className="flex-1 border border-yellow-500 text-yellow-600 hover:bg-yellow-50 py-3 px-4 rounded-lg font-medium transition-colors">
              Parcelar Fatura
            </button>
            <button className="flex-1 border border-gray-300 text-gray-700 hover:bg-gray-50 py-3 px-4 rounded-lg font-medium transition-colors">
              Débito Automático
            </button>
          </div>
        </div>

        {/* Histórico de Consumo */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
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
                    Consumo (kWh)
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

        {/* Dicas de Economia */}
        <div className="bg-green-50 rounded-xl border border-green-200 p-6 mt-6">
          <h3 className="text-lg font-semibold text-green-800 mb-3">
            💡 Dicas para Economizar
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="text-sm text-green-700">
              • Troque lâmpadas por LED • Desligue aparelhos da tomada • Use
              ar-condicionado com moderação
            </div>
            <div className="text-sm text-green-700">
              • Aproveite luz natural durante o dia • Configure geladeira em
              temperatura adequada • Evite banhos muito longos
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
