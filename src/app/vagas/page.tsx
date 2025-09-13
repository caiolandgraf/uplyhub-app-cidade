"use client";

import { useState } from "react";
import Header from "@/components/Header";
import {
  ArrowLeft,
  MapPin,
  Car,
  Clock,
  Navigation,
  Zap,
  Search,
} from "lucide-react";
import Link from "next/link";

interface Vaga {
  id: string;
  endereco: string;
  zona: "centro" | "norte" | "sul" | "leste" | "oeste";
  tipo: "gratuita" | "zona_azul" | "rotativa";
  vagas_totais: number;
  vagas_ocupadas: number;
  coordenadas: [number, number];
  horario_funcionamento: string;
  valor_hora?: number;
  tempo_maximo?: string;
  status: "ativo" | "manutencao" | "indisponivel";
}

interface FiltroVagas {
  zona: string;
  tipo: string;
  disponibilidade: string;
}

export default function VagasPage() {
  const [vagasSelecionada, setVagaSelecionada] = useState<Vaga | null>(null);
  const [filtros, setFiltros] = useState<FiltroVagas>({
    zona: "todas",
    tipo: "todos",
    disponibilidade: "todas",
  });
  const [searchTerm, setSearchTerm] = useState("");

  // Mock data - vagas de estacionamento na cidade
  const vagas: Vaga[] = [
    {
      id: "1",
      endereco: "Rua das Flores - Centro",
      zona: "centro",
      tipo: "zona_azul",
      vagas_totais: 50,
      vagas_ocupadas: 32,
      coordenadas: [-25.4284, -49.2733],
      horario_funcionamento: "08:00 - 18:00",
      valor_hora: 3.5,
      tempo_maximo: "2 horas",
      status: "ativo",
    },
    {
      id: "2",
      endereco: "Av. Principal - Shopping Center",
      zona: "centro",
      tipo: "rotativa",
      vagas_totais: 200,
      vagas_ocupadas: 180,
      coordenadas: [-25.429, -49.274],
      horario_funcionamento: "24 horas",
      valor_hora: 5.0,
      tempo_maximo: "4 horas",
      status: "ativo",
    },
    {
      id: "3",
      endereco: "Praça da Liberdade - Centro",
      zona: "centro",
      tipo: "gratuita",
      vagas_totais: 80,
      vagas_ocupadas: 45,
      coordenadas: [-25.4275, -49.2725],
      horario_funcionamento: "06:00 - 22:00",
      status: "ativo",
    },
    {
      id: "4",
      endereco: "Rua Comercial - Vila Nova",
      zona: "norte",
      tipo: "zona_azul",
      vagas_totais: 35,
      vagas_ocupadas: 28,
      coordenadas: [-25.42, -49.265],
      horario_funcionamento: "08:00 - 18:00",
      valor_hora: 2.5,
      tempo_maximo: "2 horas",
      status: "ativo",
    },
    {
      id: "5",
      endereco: "Terminal de Ônibus - Zona Sul",
      zona: "sul",
      tipo: "gratuita",
      vagas_totais: 120,
      vagas_ocupadas: 95,
      coordenadas: [-25.435, -49.28],
      horario_funcionamento: "05:00 - 23:00",
      status: "ativo",
    },
    {
      id: "6",
      endereco: "Hospital Municipal - Zona Leste",
      zona: "leste",
      tipo: "rotativa",
      vagas_totais: 60,
      vagas_ocupadas: 58,
      coordenadas: [-25.43, -49.26],
      horario_funcionamento: "24 horas",
      valor_hora: 4.0,
      tempo_maximo: "3 horas",
      status: "ativo",
    },
    {
      id: "7",
      endereco: "Parque Municipal - Zona Oeste",
      zona: "oeste",
      tipo: "gratuita",
      vagas_totais: 100,
      vagas_ocupadas: 15,
      coordenadas: [-25.432, -49.29],
      horario_funcionamento: "06:00 - 20:00",
      status: "ativo",
    },
    {
      id: "8",
      endereco: "Rua dos Serviços - Centro",
      zona: "centro",
      tipo: "zona_azul",
      vagas_totais: 40,
      vagas_ocupadas: 40,
      coordenadas: [-25.4285, -49.273],
      horario_funcionamento: "08:00 - 18:00",
      valor_hora: 3.5,
      tempo_maximo: "2 horas",
      status: "manutencao",
    },
  ];

  const vagasFiltradas = vagas.filter((vaga) => {
    const matchesSearch = vaga.endereco
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesZona = filtros.zona === "todas" || vaga.zona === filtros.zona;
    const matchesTipo = filtros.tipo === "todos" || vaga.tipo === filtros.tipo;

    let matchesDisponibilidade = true;
    if (filtros.disponibilidade === "disponiveis") {
      matchesDisponibilidade =
        vaga.vagas_ocupadas < vaga.vagas_totais && vaga.status === "ativo";
    } else if (filtros.disponibilidade === "lotadas") {
      matchesDisponibilidade = vaga.vagas_ocupadas >= vaga.vagas_totais;
    }

    return (
      matchesSearch && matchesZona && matchesTipo && matchesDisponibilidade
    );
  });

  const getDisponibilidadeColor = (vaga: Vaga) => {
    if (vaga.status !== "ativo") return "bg-gray-400";

    const percentualOcupacao = (vaga.vagas_ocupadas / vaga.vagas_totais) * 100;

    if (percentualOcupacao >= 90) return "bg-red-500";
    if (percentualOcupacao >= 70) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getStatusText = (vaga: Vaga) => {
    if (vaga.status !== "ativo") return "Indisponível";

    const percentualOcupacao = (vaga.vagas_ocupadas / vaga.vagas_totais) * 100;

    if (percentualOcupacao >= 100) return "Lotado";
    if (percentualOcupacao >= 90) return "Quase Lotado";
    if (percentualOcupacao >= 70) return "Ocupação Média";
    return "Disponível";
  };

  const getTipoIcon = (tipo: string) => {
    switch (tipo) {
      case "gratuita":
        return "🆓";
      case "zona_azul":
        return "🅿️";
      case "rotativa":
        return "🔄";
      default:
        return "🚗";
    }
  };

  const getTipoLabel = (tipo: string) => {
    switch (tipo) {
      case "gratuita":
        return "Gratuita";
      case "zona_azul":
        return "Zona Azul";
      case "rotativa":
        return "Rotativa";
      default:
        return tipo;
    }
  };

  const getZonaLabel = (zona: string) => {
    switch (zona) {
      case "centro":
        return "Centro";
      case "norte":
        return "Zona Norte";
      case "sul":
        return "Zona Sul";
      case "leste":
        return "Zona Leste";
      case "oeste":
        return "Zona Oeste";
      default:
        return zona;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userCoins={150} userName="Maria Silva" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header da página */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Link href="/" className="mr-4">
              <ArrowLeft className="w-6 h-6 text-gray-600 hover:text-gray-800" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-800 flex items-center">
                🚗 Vagas em Vias Públicas
              </h1>
              <p className="text-gray-600">
                Encontre vagas de estacionamento disponíveis na cidade
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 text-sm">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 text-green-500 rounded-full mr-1"></div>
                <span className="text-green-500">Disponível</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mr-1"></div>
                <span className="text-yellow-500">Médio</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-1"></div>
                <span className="text-red-500">Lotado</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filtros e Busca */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
            {/* Busca */}
            <div className="lg:col-span-2 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por endereço..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filtro por zona */}
            <select
              value={filtros.zona}
              onChange={(e) =>
                setFiltros((prev) => ({ ...prev, zona: e.target.value }))
              }
              className="px-4 py-3 border border-gray-300 text-gray-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="todas">Todas as Zonas</option>
              <option value="centro">Centro</option>
              <option value="norte">Zona Norte</option>
              <option value="sul">Zona Sul</option>
              <option value="leste">Zona Leste</option>
              <option value="oeste">Zona Oeste</option>
            </select>

            {/* Filtro por tipo */}
            <select
              value={filtros.tipo}
              onChange={(e) =>
                setFiltros((prev) => ({ ...prev, tipo: e.target.value }))
              }
              className="px-4 py-3 border border-gray-300 text-gray-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="todos">Todos os Tipos</option>
              <option value="gratuita">Gratuita</option>
              <option value="zona_azul">Zona Azul</option>
              <option value="rotativa">Rotativa</option>
            </select>

            {/* Filtro por disponibilidade */}
            <select
              value={filtros.disponibilidade}
              onChange={(e) =>
                setFiltros((prev) => ({
                  ...prev,
                  disponibilidade: e.target.value,
                }))
              }
              className="px-4 py-3 border border-gray-300 text-gray-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="todas">Todas</option>
              <option value="disponiveis">Disponíveis</option>
              <option value="lotadas">Lotadas</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Lista de Vagas */}
          <div className="space-y-4 max-h-[600px] overflow-y-auto">
            <h2 className="text-lg font-semibold text-gray-800 sticky top-0 bg-gray-50 py-2">
              Vagas Encontradas ({vagasFiltradas.length})
            </h2>

            {vagasFiltradas.map((vaga) => (
              <div
                key={vaga.id}
                onClick={() => setVagaSelecionada(vaga)}
                className={`bg-white rounded-xl shadow-sm border hover:shadow-md transition-all duration-200 cursor-pointer ${
                  vagasSelecionada?.id === vaga.id
                    ? "ring-2 ring-blue-500"
                    : "border-gray-100"
                }`}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-2xl">
                          {getTipoIcon(vaga.tipo)}
                        </span>
                        <div>
                          <h3 className="font-semibold text-gray-800">
                            {vaga.endereco}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {getZonaLabel(vaga.zona)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                        <span className="flex items-center">
                          <Car className="w-4 h-4 mr-1" />
                          {vaga.vagas_totais - vaga.vagas_ocupadas}/
                          {vaga.vagas_totais} vagas
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {vaga.horario_funcionamento}
                        </span>
                      </div>

                      {vaga.valor_hora && (
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span>💰 R$ {vaga.valor_hora.toFixed(2)}/hora</span>
                          {vaga.tempo_maximo && (
                            <span>⏱️ Máx: {vaga.tempo_maximo}</span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="text-right ml-4">
                      <div
                        className={`w-4 h-4 ${getDisponibilidadeColor(
                          vaga
                        )} rounded-full mb-1 ml-auto`}
                      ></div>
                      <div className="text-xs font-medium text-gray-600">
                        {getStatusText(vaga)}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {getTipoLabel(vaga.tipo)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {vagasFiltradas.length === 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                <Car className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">
                  Nenhuma vaga encontrada
                </h3>
                <p className="text-gray-500">
                  Tente ajustar os filtros ou termo de busca
                </p>
              </div>
            )}
          </div>

          {/* Mapa e Detalhes */}
          <div className="lg:sticky lg:top-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              {/* Mapa Simulado */}
              <div className="h-80 bg-gradient-to-br from-blue-100 to-green-100 relative flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                  <p className="text-gray-600 font-medium">Mapa Interativo</p>
                  <p className="text-gray-500 text-sm">
                    Visualização das vagas na cidade
                  </p>
                </div>

                {/* Marcadores simulados no mapa */}
                {vagasFiltradas.slice(0, 5).map((vaga, index) => (
                  <div
                    key={vaga.id}
                    className={`absolute w-6 h-6 ${getDisponibilidadeColor(
                      vaga
                    )} rounded-full border-2 border-white shadow-lg cursor-pointer transform hover:scale-110 transition-transform`}
                    style={{
                      left: `${20 + index * 15}%`,
                      top: `${30 + (index % 3) * 15}%`,
                    }}
                    onClick={() => setVagaSelecionada(vaga)}
                  ></div>
                ))}
              </div>

              {/* Detalhes da Vaga Selecionada */}
              {vagasSelecionada && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">
                      Detalhes da Vaga
                    </h3>
                    <button
                      onClick={() => setVagaSelecionada(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Endereço</p>
                      <p className="font-medium text-gray-800">
                        {vagasSelecionada.endereco}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Zona</p>
                        <p className="font-medium text-gray-800">
                          {getZonaLabel(vagasSelecionada.zona)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Tipo</p>
                        <p className="font-medium text-gray-800">
                          {getTipoLabel(vagasSelecionada.tipo)}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">Disponibilidade</p>
                      <div className="flex items-center space-x-2">
                        <div
                          className={`w-3 h-3 ${getDisponibilidadeColor(
                            vagasSelecionada
                          )} rounded-full`}
                        ></div>
                        <span className="font-medium text-gray-800">
                          {vagasSelecionada.vagas_totais -
                            vagasSelecionada.vagas_ocupadas}{" "}
                          de {vagasSelecionada.vagas_totais} vagas
                        </span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">
                        Horário de Funcionamento
                      </p>
                      <p className="font-medium text-gray-800">
                        {vagasSelecionada.horario_funcionamento}
                      </p>
                    </div>

                    {vagasSelecionada.valor_hora && (
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-500">
                            Valor por Hora
                          </p>
                          <p className="font-medium text-gray-800">
                            R$ {vagasSelecionada.valor_hora.toFixed(2)}
                          </p>
                        </div>
                        {vagasSelecionada.tempo_maximo && (
                          <div>
                            <p className="text-sm text-gray-500">
                              Tempo Máximo
                            </p>
                            <p className="font-medium text-gray-800">
                              {vagasSelecionada.tempo_maximo}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="pt-4 space-y-2">
                      <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2">
                        <Navigation className="w-5 h-5" />
                        <span>Como Chegar</span>
                      </button>

                      {vagasSelecionada.tipo !== "gratuita" && (
                        <button className="w-full bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2">
                          <Zap className="w-5 h-5" />
                          <span>Pagar Estacionamento</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {!vagasSelecionada && (
                <div className="p-6 text-center text-gray-500">
                  <p>Selecione uma vaga na lista para ver os detalhes</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
