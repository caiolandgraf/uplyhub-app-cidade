"use client";

import Header from "@/components/Header";
import { ArrowLeft, Phone, AlertTriangle } from "lucide-react";
import Link from "next/link";

export default function EmergenciasPage() {
  const contatos = [
    {
      nome: "Bombeiros",
      numero: "193",
      descricao: "Incêndios, resgates, emergências",
      icon: "🚒",
      cor: "bg-red-50 border-red-200 text-red-800",
    },
    {
      nome: "Polícia Militar",
      numero: "190",
      descricao: "Crimes, violência, segurança",
      icon: "🚔",
      cor: "bg-blue-50 border-blue-200 text-blue-800",
    },
    {
      nome: "SAMU",
      numero: "192",
      descricao: "Urgências médicas",
      icon: "🚑",
      cor: "bg-red-50 border-red-200 text-red-800",
    },
    {
      nome: "SIATE",
      numero: "193",
      descricao: "Atendimento pré-hospitalar",
      icon: "🏥",
      cor: "bg-orange-50 border-orange-200 text-orange-800",
    },
    {
      nome: "Polícia Civil",
      numero: "197",
      descricao: "Investigações, boletins de ocorrência",
      icon: "🏛️",
      cor: "bg-gray-50 border-gray-200 text-gray-800",
    },
    {
      nome: "Defesa Civil",
      numero: "199",
      descricao: "Desastres naturais, prevenção",
      icon: "⛑️",
      cor: "bg-yellow-50 border-yellow-200 text-yellow-800",
    },
  ];

  const handleCall = (numero: string) => {
    window.open(`tel:${numero}`, "_self");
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
              🚨 Contatos de Emergência
            </h1>
            <p className="text-gray-600">
              Números importantes para situações de emergência
            </p>
          </div>
        </div>

        {/* Alerta */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            <div>
              <h3 className="font-semibold text-red-800">Atenção!</h3>
              <p className="text-red-700 text-sm">
                Em caso de emergência real, ligue imediatamente para o número
                apropriado. Não hesite!
              </p>
            </div>
          </div>
        </div>

        {/* Grid de Contatos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contatos.map((contato, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl shadow-sm border-2 p-6 hover:shadow-md transition-all duration-200 ${contato.cor
                .replace("bg-", "hover:bg-")
                .replace("-50", "-100")}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">{contato.icon}</span>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-800">
                      {contato.nome}
                    </h3>
                    <p className="text-sm text-gray-600">{contato.descricao}</p>
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-800">
                  {contato.numero}
                </div>
              </div>

              <button
                onClick={() => handleCall(contato.numero)}
                className="w-full bg-red-500 hover:bg-red-600 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>Ligar Agora</span>
              </button>
            </div>
          ))}
        </div>

        {/* Instruções Adicionais */}
        <div className="mt-8 space-y-6">
          {/* O que fazer em emergências */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              📋 O que fazer em uma emergência
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-700 mb-2">
                  1. Mantenha a calma
                </h4>
                <p className="text-sm text-gray-600 mb-3">
                  Respire fundo e avalie a situação com clareza.
                </p>

                <h4 className="font-medium text-gray-700 mb-2">
                  2. Garanta sua segurança
                </h4>
                <p className="text-sm text-gray-600">
                  Não se coloque em risco desnecessário.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-gray-700 mb-2">
                  3. Ligue para o número correto
                </h4>
                <p className="text-sm text-gray-600 mb-3">
                  Use a lista acima para escolher o serviço adequado.
                </p>

                <h4 className="font-medium text-gray-700 mb-2">
                  4. Forneça informações claras
                </h4>
                <p className="text-sm text-gray-600">
                  Diga onde você está, o que aconteceu e quantas pessoas estão
                  envolvidas.
                </p>
              </div>
            </div>
          </div>

          {/* Outros Números Úteis */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              📞 Outros Números Úteis
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2 text-gray-900">
                <p className="text-sm">
                  <strong>Disque 100:</strong> Direitos Humanos
                </p>
                <p className="text-sm">
                  <strong>Disque 180:</strong> Violência contra a mulher
                </p>
                <p className="text-sm">
                  <strong>156:</strong> Serviços municipais
                </p>
              </div>
              <div className="space-y-2 text-gray-900">
                <p className="text-sm">
                  <strong>181:</strong> Disque Denúncia
                </p>
                <p className="text-sm">
                  <strong>188:</strong> Centro de Valorização da Vida
                </p>
                <p className="text-sm">
                  <strong>0800-61-6161:</strong> Disque Saúde
                </p>
              </div>
            </div>
          </div>

          {/* Localização Atual */}
          <div className="bg-blue-50 rounded-xl border border-blue-200 p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">
              📍 Sua Localização
            </h3>
            <p className="text-blue-700 text-sm mb-3">
              Para emergências, é importante saber sua localização exata.
              Mantenha sempre em mente o endereço onde você está.
            </p>
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Compartilhar Localização
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
