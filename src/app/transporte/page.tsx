"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { ArrowLeft, MapPin, Bus, Navigation, Route } from "lucide-react";
import Link from "next/link";

interface Linha {
  id: string;
  numero: string;
  nome: string;
  origem: string;
  destino: string;
  cor: string;
  status: "normal" | "atraso" | "manutencao";
  intervalo_min: number;
  valor: number;
  onibus_ativos: number;
}

interface Ponto {
  id: string;
  nome: string;
  endereco: string;
  linhas: string[];
  coordenadas: [number, number];
  proximo_onibus: {
    linha: string;
    tempo_chegada: number;
  }[];
  estrutura: {
    cobertura: boolean;
    banco: boolean;
    iluminacao: boolean;
  };
}

interface Horario {
  dia_semana: string;
  primeiro: string;
  ultimo: string;
  intervalo_pico: string;
  intervalo_normal: string;
}

export default function TransportePage() {
  const [linhaSelecionada, setLinhaSelecionada] = useState<string | null>(null);
  const [pontoSelecionado, setPontoSelecionado] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"linhas" | "pontos" | "rotas">(
    "linhas"
  );

  // Dados das linhas de ônibus
  const linhas: Linha[] = [
    {
      id: "1",
      numero: "100",
      nome: "Centro - Terminal Norte",
      origem: "Centro",
      destino: "Terminal Norte",
      cor: "bg-blue-500",
      status: "normal",
      intervalo_min: 15,
      valor: 4.5,
      onibus_ativos: 8,
    },
    {
      id: "2",
      numero: "200",
      nome: "Vila Nova - Shopping",
      origem: "Vila Nova",
      destino: "Shopping Center",
      cor: "bg-green-500",
      status: "normal",
      intervalo_min: 20,
      valor: 4.5,
      onibus_ativos: 6,
    },
    {
      id: "3",
      numero: "300",
      nome: "Jardim - Hospital",
      origem: "Jardim Primavera",
      destino: "Hospital Municipal",
      cor: "bg-red-500",
      status: "atraso",
      intervalo_min: 25,
      valor: 4.5,
      onibus_ativos: 4,
    },
    {
      id: "4",
      numero: "400",
      nome: "Circular Centro",
      origem: "Centro",
      destino: "Centro (Circular)",
      cor: "bg-purple-500",
      status: "normal",
      intervalo_min: 12,
      valor: 3.5,
      onibus_ativos: 5,
    },
    {
      id: "5",
      numero: "500",
      nome: "Zona Industrial",
      origem: "Terminal Sul",
      destino: "Zona Industrial",
      cor: "bg-orange-500",
      status: "manutencao",
      intervalo_min: 30,
      valor: 5.0,
      onibus_ativos: 2,
    },
  ];

  // Pontos de ônibus
  const pontos: Ponto[] = [
    {
      id: "1",
      nome: "Terminal Centro",
      endereco: "Rua Principal, s/n - Centro",
      linhas: ["100", "200", "400"],
      coordenadas: [-25.4284, -49.2733],
      proximo_onibus: [
        { linha: "100", tempo_chegada: 3 },
        { linha: "200", tempo_chegada: 7 },
        { linha: "400", tempo_chegada: 12 },
      ],
      estrutura: {
        cobertura: true,
        banco: true,
        iluminacao: true,
      },
    },
    {
      id: "2",
      nome: "Shopping Center",
      endereco: "Av. Comercial, 1000",
      linhas: ["200", "300"],
      coordenadas: [-25.429, -49.274],
      proximo_onibus: [
        { linha: "200", tempo_chegada: 5 },
        { linha: "300", tempo_chegada: 15 },
      ],
      estrutura: {
        cobertura: true,
        banco: true,
        iluminacao: true,
      },
    },
    {
      id: "3",
      nome: "Hospital Municipal",
      endereco: "Rua da Saúde, 50",
      linhas: ["100", "300"],
      coordenadas: [-25.43, -49.26],
      proximo_onibus: [
        { linha: "100", tempo_chegada: 8 },
        { linha: "300", tempo_chegada: 20 },
      ],
      estrutura: {
        cobertura: true,
        banco: false,
        iluminacao: true,
      },
    },
    {
      id: "4",
      nome: "Praça da Liberdade",
      endereco: "Praça da Liberdade - Centro",
      linhas: ["400"],
      coordenadas: [-25.4275, -49.2725],
      proximo_onibus: [{ linha: "400", tempo_chegada: 6 }],
      estrutura: {
        cobertura: false,
        banco: true,
        iluminacao: true,
      },
    },
    {
      id: "5",
      nome: "Terminal Norte",
      endereco: "Av. Norte, 2000",
      linhas: ["100", "500"],
      coordenadas: [-25.42, -49.265],
      proximo_onibus: [
        { linha: "100", tempo_chegada: 10 },
        { linha: "500", tempo_chegada: 25 },
      ],
      estrutura: {
        cobertura: true,
        banco: true,
        iluminacao: true,
      },
    },
  ];

  // Horários das linhas
  const horarios: Record<string, Horario[]> = {
    "100": [
      {
        dia_semana: "Segunda a Sexta",
        primeiro: "05:00",
        ultimo: "23:30",
        intervalo_pico: "10-12 min",
        intervalo_normal: "15-20 min",
      },
      {
        dia_semana: "Sábado",
        primeiro: "06:00",
        ultimo: "22:00",
        intervalo_pico: "15 min",
        intervalo_normal: "20-25 min",
      },
      {
        dia_semana: "Domingo",
        primeiro: "07:00",
        ultimo: "21:00",
        intervalo_pico: "20 min",
        intervalo_normal: "25-30 min",
      },
    ],
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal":
        return "text-green-600 bg-green-100";
      case "atraso":
        return "text-yellow-600 bg-yellow-100";
      case "manutencao":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "normal":
        return "Normal";
      case "atraso":
        return "Atraso";
      case "manutencao":
        return "Manutenção";
      default:
        return "Desconhecido";
    }
  };

  const linhaDetalhes = linhaSelecionada
    ? linhas.find((l) => l.id === linhaSelecionada)
    : null;
  const pontoDetalhes = pontoSelecionado
    ? pontos.find((p) => p.id === pontoSelecionado)
    : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userCoins={150} userName="Maria Silva" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header da página */}
        <div className="flex items-center mb-6">
          <Link href="/" className="mr-4">
            <ArrowLeft className="w-6 h-6 text-gray-600 hover:text-gray-800" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center">
              🚌 Transporte Público
            </h1>
            <p className="text-gray-600">
              Horários, rotas e informações em tempo real
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-1">
            <div className="flex space-x-1">
              <button
                onClick={() => setActiveTab("linhas")}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
                  activeTab === "linhas"
                    ? "bg-blue-500 text-white"
                    : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                <Bus className="w-5 h-5" />
                <span>Linhas</span>
              </button>
              <button
                onClick={() => setActiveTab("pontos")}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
                  activeTab === "pontos"
                    ? "bg-blue-500 text-white"
                    : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                <MapPin className="w-5 h-5" />
                <span>Pontos</span>
              </button>
              <button
                onClick={() => setActiveTab("rotas")}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
                  activeTab === "rotas"
                    ? "bg-blue-500 text-white"
                    : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                <Route className="w-5 h-5" />
                <span>Mapa de Rotas</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Conteúdo Principal */}
          <div className="space-y-4">
            {activeTab === "linhas" && (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-800">
                    Linhas de Ônibus
                  </h2>
                  <div className="text-sm text-gray-600">
                    {linhas.length} linhas ativas
                  </div>
                </div>

                <div className="space-y-3">
                  {linhas.map((linha) => (
                    <div
                      key={linha.id}
                      onClick={() => setLinhaSelecionada(linha.id)}
                      className={`bg-white rounded-xl shadow-sm border hover:shadow-md transition-all duration-200 cursor-pointer ${
                        linhaSelecionada === linha.id
                          ? "ring-2 ring-blue-500"
                          : "border-gray-100"
                      }`}
                    >
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div
                              className={`w-12 h-12 ${linha.cor} rounded-lg flex items-center justify-center text-white font-bold text-lg`}
                            >
                              {linha.numero}
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-800">
                                {linha.nome}
                              </h3>
                              <p className="text-sm text-gray-600">
                                {linha.origem} ↔ {linha.destino}
                              </p>
                            </div>
                          </div>

                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              linha.status
                            )}`}
                          >
                            {getStatusText(linha.status)}
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-gray-500">Intervalo</p>
                            <p className="font-medium text-gray-800">
                              {linha.intervalo_min} min
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-500">Tarifa</p>
                            <p className="font-medium text-gray-800">
                              R$ {linha.valor.toFixed(2)}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-500">Ônibus Ativos</p>
                            <p className="font-medium text-gray-800">
                              {linha.onibus_ativos}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === "pontos" && (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-800">
                    Pontos de Ônibus
                  </h2>
                  <div className="text-sm text-gray-600">
                    {pontos.length} pontos cadastrados
                  </div>
                </div>

                <div className="space-y-3">
                  {pontos.map((ponto) => (
                    <div
                      key={ponto.id}
                      onClick={() => setPontoSelecionado(ponto.id)}
                      className={`bg-white rounded-xl shadow-sm border hover:shadow-md transition-all duration-200 cursor-pointer ${
                        pontoSelecionado === ponto.id
                          ? "ring-2 ring-blue-500"
                          : "border-gray-100"
                      }`}
                    >
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-semibold text-gray-800">
                              {ponto.nome}
                            </h3>
                            <p className="text-sm text-gray-600 mb-2">
                              {ponto.endereco}
                            </p>

                            <div className="flex flex-wrap gap-1">
                              {ponto.linhas.map((linha) => {
                                const linhaInfo = linhas.find(
                                  (l) => l.numero === linha
                                );
                                return (
                                  <span
                                    key={linha}
                                    className={`px-2 py-1 text-xs font-medium text-white rounded ${
                                      linhaInfo ? linhaInfo.cor : "bg-gray-500"
                                    }`}
                                  >
                                    {linha}
                                  </span>
                                );
                              })}
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="text-sm text-gray-500 mb-1">
                              Próximo
                            </div>
                            {ponto.proximo_onibus.length > 0 && (
                              <div className="text-lg font-bold text-blue-600">
                                {ponto.proximo_onibus[0].tempo_chegada} min
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center space-x-4 text-xs text-gray-600">
                          <div className="flex items-center space-x-1">
                            <span>
                              {ponto.estrutura.cobertura ? "☂️" : "☀️"}
                            </span>
                            <span>Cobertura</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <span>{ponto.estrutura.banco ? "🪑" : "❌"}</span>
                            <span>Banco</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <span>
                              {ponto.estrutura.iluminacao ? "💡" : "🌙"}
                            </span>
                            <span>Iluminação</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === "rotas" && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">
                  Mapa de Rotas
                </h2>

                {/* Mapa Simulado */}
                <div className="h-96 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg relative flex items-center justify-center mb-4">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                    <p className="text-gray-600 font-medium">
                      Mapa Interativo de Rotas
                    </p>
                    <p className="text-gray-500 text-sm">
                      Visualização das linhas de ônibus
                    </p>
                  </div>

                  {/* Rotas simuladas no mapa */}
                  {linhas.slice(0, 3).map((linha, index) => (
                    <div
                      key={linha.id}
                      className="absolute w-3 h-20 opacity-60 rounded-full"
                      style={{
                        backgroundColor: linha.cor
                          .replace("bg-", "")
                          .replace("-500", ""),
                        left: `${25 + index * 20}%`,
                        top: `${20 + index * 10}%`,
                        transform: `rotate(${30 + index * 15}deg)`,
                      }}
                    ></div>
                  ))}

                  {/* Pontos no mapa */}
                  {pontos.slice(0, 4).map((ponto, index) => (
                    <div
                      key={ponto.id}
                      className="absolute w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg cursor-pointer transform hover:scale-110 transition-transform"
                      style={{
                        left: `${20 + index * 20}%`,
                        top: `${30 + (index % 2) * 20}%`,
                      }}
                      onClick={() => setPontoSelecionado(ponto.id)}
                    ></div>
                  ))}
                </div>

                {/* Legenda */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {linhas.map((linha) => (
                    <div key={linha.id} className="flex items-center space-x-2">
                      <div className={`w-4 h-4 ${linha.cor} rounded`}></div>
                      <span className="text-sm text-gray-700">
                        {linha.numero} - {linha.nome}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Painel de Detalhes */}
          <div className="lg:sticky lg:top-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              {activeTab === "linhas" && linhaDetalhes && (
                <div className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div
                      className={`w-12 h-12 ${linhaDetalhes.cor} rounded-lg flex items-center justify-center text-white font-bold text-lg`}
                    >
                      {linhaDetalhes.numero}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {linhaDetalhes.nome}
                      </h3>
                      <p className="text-gray-600">
                        {linhaDetalhes.origem} ↔ {linhaDetalhes.destino}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Status Atual</p>
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            linhaDetalhes.status
                          )}`}
                        >
                          {getStatusText(linhaDetalhes.status)}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Tarifa</p>
                        <p className="font-medium text-gray-800">
                          R$ {linhaDetalhes.valor.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-2">
                        Horários de Funcionamento
                      </p>
                      <div className="bg-gray-50 text-gray-900 rounded-lg p-3 space-y-2">
                        <div className="flex justify-between text-sm text-gray-900">
                          <span>Segunda a Sexta:</span>
                          <span className="font-medium">05:00 - 23:30</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-900">
                          <span>Sábado:</span>
                          <span className="font-medium">06:00 - 22:00</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-900">
                          <span>Domingo:</span>
                          <span className="font-medium">07:00 - 21:00</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-2">
                        Intervalo Entre Ônibus
                      </p>
                      <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                        <div className="flex justify-between text-sm text-gray-900">
                          <span>Horário de Pico:</span>
                          <span className="font-medium">10-12 min</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-900">
                          <span>Horário Normal:</span>
                          <span className="font-medium">15-20 min</span>
                        </div>
                      </div>
                    </div>

                    <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2">
                      <Navigation className="w-5 h-5" />
                      <span>Ver Rota no Mapa</span>
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "pontos" && pontoDetalhes && (
                <div className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <MapPin className="w-8 h-8 text-blue-600" />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {pontoDetalhes.nome}
                      </h3>
                      <p className="text-gray-600">{pontoDetalhes.endereco}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-500 mb-2">
                        Linhas que Passam
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {pontoDetalhes.linhas.map((linha) => {
                          const linhaInfo = linhas.find(
                            (l) => l.numero === linha
                          );
                          return (
                            <span
                              key={linha}
                              className={`px-3 py-1 text-sm font-medium text-white rounded-lg ${
                                linhaInfo ? linhaInfo.cor : "bg-gray-500"
                              }`}
                            >
                              {linha} - {linhaInfo?.nome}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-2">
                        Próximos Ônibus
                      </p>
                      <div className="space-y-2">
                        {pontoDetalhes.proximo_onibus.map((onibus, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between bg-gray-50 rounded-lg p-3 text-gray-900"
                          >
                            <div className="flex items-center space-x-2">
                              <Bus className="w-4 h-4 text-blue-600" />
                              <span className="font-medium">
                                Linha {onibus.linha}
                              </span>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-blue-600">
                                {onibus.tempo_chegada} min
                              </div>
                              <div className="text-xs text-gray-500">
                                chegada
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-2">
                        Estrutura do Ponto
                      </p>
                      <div className="grid grid-cols-1 gap-2">
                        <div
                          className={`flex items-center justify-between p-2 rounded ${
                            pontoDetalhes.estrutura.cobertura
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          <span className="text-sm">Cobertura</span>
                          <span>
                            {pontoDetalhes.estrutura.cobertura ? "✓" : "✗"}
                          </span>
                        </div>
                        <div
                          className={`flex items-center justify-between p-2 rounded ${
                            pontoDetalhes.estrutura.banco
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          <span className="text-sm">Banco</span>
                          <span>
                            {pontoDetalhes.estrutura.banco ? "✓" : "✗"}
                          </span>
                        </div>
                        <div
                          className={`flex items-center justify-between p-2 rounded ${
                            pontoDetalhes.estrutura.iluminacao
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          <span className="text-sm">Iluminação</span>
                          <span>
                            {pontoDetalhes.estrutura.iluminacao ? "✓" : "✗"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2">
                      <Navigation className="w-5 h-5" />
                      <span>Como Chegar</span>
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "rotas" && (
                <div className="p-6 text-center text-gray-500">
                  <Route className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="mb-2">Selecione uma linha ou ponto no mapa</p>
                  <p className="text-sm">para ver informações detalhadas</p>
                </div>
              )}

              {!linhaDetalhes && !pontoDetalhes && activeTab !== "rotas" && (
                <div className="p-6 text-center text-gray-500">
                  <Bus className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="mb-2">
                    Selecione uma {activeTab === "linhas" ? "linha" : "ponto"}
                  </p>
                  <p className="text-sm">para ver informações detalhadas</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
