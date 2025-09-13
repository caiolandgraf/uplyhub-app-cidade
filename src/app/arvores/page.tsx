"use client";

import { useState } from "react";
import Header from "@/components/Header";
import {
  ArrowLeft,
  MapPin,
  Trees,
  Coins,
  Camera,
  Calendar,
  Award,
  Leaf,
  Globe,
  Users,
  Target,
  Clock,
  Trophy,
} from "lucide-react";
import Link from "next/link";

interface Arvore {
  id: string;
  nome: string;
  especie: string;
  localizacao: {
    endereco: string;
    latitude: number;
    longitude: number;
    bairro: string;
  };
  status: "plantada" | "em_crescimento" | "adulta" | "morta";
  data_plantio: string;
  plantado_por: string;
  recompensa_moedas: number;
  altura_atual: number;
  altura_estimada: number;
  foto?: string;
  descricao: string;
  co2_absorvido: number;
}

interface LocalPlantio {
  id: string;
  nome: string;
  endereco: string;
  latitude: number;
  longitude: number;
  bairro: string;
  disponivel: boolean;
  tipo: "praca" | "parque" | "calcada" | "escola" | "hospital";
  recompensa_base: number;
  vagas_restantes: number;
  especie_recomendada: string[];
}

interface Especie {
  id: string;
  nome: string;
  nome_cientifico: string;
  altura_maxima: number;
  tempo_crescimento: string;
  co2_anual: number;
  nativa: boolean;
  cuidados: string[];
  recompensa_extra: number;
}

export default function ArvoresPage() {
  const [userCoins, setUserCoins] = useState(150);
  const [activeTab, setActiveTab] = useState<
    "plantar" | "minhas" | "mapa" | "especies"
  >("plantar");
  const [localSelecionado, setLocalSelecionado] = useState<LocalPlantio | null>(
    null
  );
  const [especieSelecionada, setEspecieSelecionada] = useState<Especie | null>(
    null
  );
  const [showPlantioModal, setShowPlantioModal] = useState(false);
  const [showCameraModal, setShowCameraModal] = useState(false);
  const [foto, setFoto] = useState<string | null>(null);
  const [nomeArvore, setNomeArvore] = useState("");
  const [filterBairro, setFilterBairro] = useState("");
  const [filterTipo, setFilterTipo] = useState("");

  // Mock data - locais de plantio
  const locaisPlantio: LocalPlantio[] = [
    {
      id: "1",
      nome: "Praça da Liberdade",
      endereco: "Praça da Liberdade, Centro",
      latitude: -25.4284,
      longitude: -49.2733,
      bairro: "Centro",
      disponivel: true,
      tipo: "praca",
      recompensa_base: 50,
      vagas_restantes: 8,
      especie_recomendada: ["Ipê Amarelo", "Jacarandá", "Pau Brasil"],
    },
    {
      id: "2",
      nome: "Parque Barigüi",
      endereco: "Parque São Lourenço, Santo Inácio",
      latitude: -25.4195,
      longitude: -49.3198,
      bairro: "Santo Inácio",
      disponivel: true,
      tipo: "parque",
      recompensa_base: 75,
      vagas_restantes: 15,
      especie_recomendada: ["Araucária", "Cedro", "Imbuia"],
    },
    {
      id: "3",
      nome: "Escola Municipal Santos Dumont",
      endereco: "Rua das Flores, 123, Batel",
      latitude: -25.4372,
      longitude: -49.2844,
      bairro: "Batel",
      disponivel: true,
      tipo: "escola",
      recompensa_base: 60,
      vagas_restantes: 5,
      especie_recomendada: ["Sibipiruna", "Manacá da Serra"],
    },
    {
      id: "4",
      nome: "Hospital São Vicente",
      endereco: "Av. Vicente Machado, 456",
      latitude: -25.4244,
      longitude: -49.2654,
      bairro: "Centro",
      disponivel: true,
      tipo: "hospital",
      recompensa_base: 80,
      vagas_restantes: 3,
      especie_recomendada: ["Pau Brasil", "Ipê Rosa"],
    },
    {
      id: "5",
      nome: "Calçada Rua XV de Novembro",
      endereco: "Rua XV de Novembro, Centro",
      latitude: -25.4284,
      longitude: -49.2711,
      bairro: "Centro",
      disponivel: false,
      tipo: "calcada",
      recompensa_base: 40,
      vagas_restantes: 0,
      especie_recomendada: ["Quaresmeira", "Manacá"],
    },
  ];

  // Mock data - espécies disponíveis
  const especies: Especie[] = [
    {
      id: "1",
      nome: "Ipê Amarelo",
      nome_cientifico: "Tabebuia chrysotricha",
      altura_maxima: 20,
      tempo_crescimento: "15-20 anos",
      co2_anual: 22,
      nativa: true,
      cuidados: [
        "Rega semanal no primeiro ano",
        "Poda de formação",
        "Proteção contra pragas",
      ],
      recompensa_extra: 10,
    },
    {
      id: "2",
      nome: "Jacarandá",
      nome_cientifico: "Jacaranda mimosifolia",
      altura_maxima: 15,
      tempo_crescimento: "10-15 anos",
      co2_anual: 18,
      nativa: true,
      cuidados: [
        "Rega moderada",
        "Solo bem drenado",
        "Espaço para crescimento",
      ],
      recompensa_extra: 8,
    },
    {
      id: "3",
      nome: "Araucária",
      nome_cientifico: "Araucaria angustifolia",
      altura_maxima: 35,
      tempo_crescimento: "50+ anos",
      co2_anual: 35,
      nativa: true,
      cuidados: ["Clima frio", "Solo ácido", "Proteção inicial"],
      recompensa_extra: 25,
    },
    {
      id: "4",
      nome: "Pau Brasil",
      nome_cientifico: "Paubrasilia echinata",
      altura_maxima: 15,
      tempo_crescimento: "20-30 anos",
      co2_anual: 20,
      nativa: true,
      cuidados: ["Solo fértil", "Irrigação regular", "Proteção solar inicial"],
      recompensa_extra: 15,
    },
    {
      id: "5",
      nome: "Sibipiruna",
      nome_cientifico: "Poincianella pluviosa",
      altura_maxima: 18,
      tempo_crescimento: "15-25 anos",
      co2_anual: 25,
      nativa: true,
      cuidados: ["Adaptável", "Rega moderada", "Poda anual"],
      recompensa_extra: 12,
    },
  ];

  // Mock data - minhas árvores
  const minhasArvores: Arvore[] = [
    {
      id: "1",
      nome: "Esperança",
      especie: "Ipê Amarelo",
      localizacao: {
        endereco: "Praça da Liberdade, Centro",
        latitude: -25.4284,
        longitude: -49.2733,
        bairro: "Centro",
      },
      status: "em_crescimento",
      data_plantio: "2025-06-15",
      plantado_por: "Maria Silva",
      recompensa_moedas: 60,
      altura_atual: 1.2,
      altura_estimada: 20,
      foto: "🌱",
      descricao: "Minha primeira árvore plantada no programa da cidade!",
      co2_absorvido: 2.5,
    },
    {
      id: "2",
      nome: "Força da Natureza",
      especie: "Araucária",
      localizacao: {
        endereco: "Parque Barigüi, Santo Inácio",
        latitude: -25.4195,
        longitude: -49.3198,
        bairro: "Santo Inácio",
      },
      status: "em_crescimento",
      data_plantio: "2025-08-20",
      plantado_por: "Maria Silva",
      recompensa_moedas: 100,
      altura_atual: 0.8,
      altura_estimada: 35,
      foto: "🌿",
      descricao: "Uma araucária para o futuro das próximas gerações.",
      co2_absorvido: 1.2,
    },
    {
      id: "3",
      nome: "Memória Verde",
      especie: "Jacarandá",
      localizacao: {
        endereco: "Escola Santos Dumont, Batel",
        latitude: -25.4372,
        longitude: -49.2844,
        bairro: "Batel",
      },
      status: "adulta",
      data_plantio: "2020-03-10",
      plantado_por: "Maria Silva",
      recompensa_moedas: 68,
      altura_atual: 12,
      altura_estimada: 15,
      foto: "🌳",
      descricao: "Plantada em memória da minha avó. Já está florida!",
      co2_absorvido: 90,
    },
  ];

  const tiposLocal = [
    {
      id: "praca",
      nome: "Praças",
      icon: "🏞️",
      cor: "bg-green-100 text-green-700",
    },
    {
      id: "parque",
      nome: "Parques",
      icon: "🌲",
      cor: "bg-green-100 text-green-700",
    },
    {
      id: "escola",
      nome: "Escolas",
      icon: "🏫",
      cor: "bg-blue-100 text-blue-700",
    },
    {
      id: "hospital",
      nome: "Hospitais",
      icon: "🏥",
      cor: "bg-red-100 text-red-700",
    },
    {
      id: "calcada",
      nome: "Calçadas",
      icon: "🛣️",
      cor: "bg-gray-100 text-gray-700",
    },
  ];

  const statusArvore = {
    plantada: {
      texto: "Recém Plantada",
      cor: "bg-yellow-100 text-yellow-800",
      icon: "🌱",
    },
    em_crescimento: {
      texto: "Crescendo",
      cor: "bg-green-100 text-green-800",
      icon: "🌿",
    },
    adulta: { texto: "Adulta", cor: "bg-green-100 text-green-800", icon: "🌳" },
    morta: { texto: "Morta", cor: "bg-red-100 text-red-800", icon: "🍂" },
  };

  const bairros = [...new Set(locaisPlantio.map((local) => local.bairro))];

  const locaisFiltrados = locaisPlantio.filter((local) => {
    return (
      (filterBairro === "" || local.bairro === filterBairro) &&
      (filterTipo === "" || local.tipo === filterTipo)
    );
  });

  const selecionarLocal = (local: LocalPlantio) => {
    if (local.disponivel) {
      setLocalSelecionado(local);
    }
  };

  const iniciarPlantio = () => {
    if (localSelecionado && especieSelecionada) {
      setShowPlantioModal(true);
    }
  };

  const confirmarPlantio = () => {
    if (localSelecionado && especieSelecionada && nomeArvore) {
      const recompensaTotal =
        localSelecionado.recompensa_base + especieSelecionada.recompensa_extra;
      setUserCoins((prev) => prev + recompensaTotal);

      alert(
        `Parabéns! Árvore "${nomeArvore}" plantada com sucesso! Você ganhou ${recompensaTotal} moedas!`
      );

      // Reset
      setShowPlantioModal(false);
      setLocalSelecionado(null);
      setEspecieSelecionada(null);
      setNomeArvore("");
      setFoto(null);
    }
  };

  const calcularIdadeDias = (dataPlantio: string) => {
    const hoje = new Date();
    const plantio = new Date(dataPlantio);
    const diffTime = hoje.getTime() - plantio.getTime();
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  };

  const calcularProgressoCrescimento = (
    alturaAtual: number,
    alturaEstimada: number
  ) => {
    return Math.round((alturaAtual / alturaEstimada) * 100);
  };

  const LocalCard = ({ local }: { local: LocalPlantio }) => {
    const tipoInfo = tiposLocal.find((t) => t.id === local.tipo)!;

    return (
      <div
        onClick={() => selecionarLocal(local)}
        className={`bg-white rounded-xl shadow-sm border-2 transition-all duration-200 p-6 ${
          local.disponivel
            ? localSelecionado?.id === local.id
              ? "border-blue-500 shadow-lg cursor-pointer"
              : "border-gray-100 hover:border-blue-300 hover:shadow-md cursor-pointer"
            : "border-gray-200 opacity-50 cursor-not-allowed"
        }`}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div
              className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl ${tipoInfo.cor}`}
            >
              {tipoInfo.icon}
            </div>
            <div>
              <h3 className="font-semibold text-lg text-gray-800">
                {local.nome}
              </h3>
              <p className="text-gray-600 text-sm">{local.endereco}</p>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium mt-1 inline-block ${tipoInfo.cor}`}
              >
                {tipoInfo.nome}
              </span>
            </div>
          </div>

          <div className="text-right">
            {local.disponivel ? (
              <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                {local.vagas_restantes} vagas
              </div>
            ) : (
              <div className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium">
                Indisponível
              </div>
            )}
            <div className="mt-2 flex items-center text-yellow-600 font-bold">
              <Coins className="w-4 h-4 mr-1" />
              {local.recompensa_base}+
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="w-4 h-4 mr-2" />
            <span>{local.bairro}</span>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-1">Espécies recomendadas:</p>
            <div className="flex flex-wrap gap-1">
              {local.especie_recomendada.slice(0, 2).map((especie) => (
                <span
                  key={especie}
                  className="bg-green-50 text-green-700 px-2 py-1 rounded text-xs"
                >
                  {especie}
                </span>
              ))}
              {local.especie_recomendada.length > 2 && (
                <span className="bg-gray-50 text-gray-600 px-2 py-1 rounded text-xs">
                  +{local.especie_recomendada.length - 2} mais
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const EspecieCard = ({ especie }: { especie: Especie }) => {
    return (
      <div
        onClick={() => setEspecieSelecionada(especie)}
        className={`bg-white rounded-xl shadow-sm border-2 transition-all duration-200 p-6 cursor-pointer ${
          especieSelecionada?.id === especie.id
            ? "border-green-500 shadow-lg"
            : "border-gray-100 hover:border-green-300 hover:shadow-md"
        }`}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-semibold text-lg text-gray-800">
              {especie.nome}
            </h3>
            <p className="text-gray-600 text-sm italic">
              {especie.nome_cientifico}
            </p>
            <div className="flex items-center space-x-2 mt-2">
              {especie.nativa && (
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                  🇧🇷 Nativa
                </span>
              )}
              <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                {especie.altura_maxima}m máx
              </span>
            </div>
          </div>

          <div className="text-right">
            <div className="flex items-center text-yellow-600 font-bold mb-1">
              <Coins className="w-4 h-4 mr-1" />+{especie.recompensa_extra}
            </div>
            <div className="text-xs text-gray-500">
              {especie.co2_anual} kg CO₂/ano
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-2" />
            <span>{especie.tempo_crescimento}</span>
          </div>
          <div className="flex items-center">
            <Leaf className="w-4 h-4 mr-2" />
            <span>{especie.co2_anual} kg CO₂/ano</span>
          </div>
        </div>

        <div>
          <p className="text-sm text-gray-600 mb-1">Principais cuidados:</p>
          <div className="space-y-1">
            {especie.cuidados.slice(0, 2).map((cuidado, index) => (
              <div
                key={index}
                className="text-xs text-gray-500 flex items-center"
              >
                <div className="w-1 h-1 bg-green-500 rounded-full mr-2"></div>
                {cuidado}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const ArvoreCard = ({ arvore }: { arvore: Arvore }) => {
    const statusInfo = statusArvore[arvore.status];
    const idadeDias = calcularIdadeDias(arvore.data_plantio);
    const progressoCrescimento = calcularProgressoCrescimento(
      arvore.altura_atual,
      arvore.altura_estimada
    );

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center text-3xl">
                {arvore.foto}
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  {arvore.nome}
                </h3>
                <p className="text-gray-600 text-sm">{arvore.especie}</p>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${statusInfo.cor} mt-1 inline-block`}
                >
                  {statusInfo.icon} {statusInfo.texto}
                </span>
              </div>
            </div>

            <div className="text-right">
              <div className="text-sm text-gray-500">{idadeDias} dias</div>
              <div className="flex items-center text-yellow-600 font-bold mt-1">
                <Coins className="w-4 h-4 mr-1" />
                {arvore.recompensa_moedas}
              </div>
            </div>
          </div>

          <p className="text-gray-600 text-sm mb-4">{arvore.descricao}</p>

          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-2" />
              <span>{arvore.localizacao.bairro}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              <span>
                {new Date(arvore.data_plantio).toLocaleDateString("pt-BR")}
              </span>
            </div>
            <div className="flex items-center">
              <Trees className="w-4 h-4 mr-2" />
              <span>
                {arvore.altura_atual}m de {arvore.altura_estimada}m
              </span>
            </div>
            <div className="flex items-center">
              <Globe className="w-4 h-4 mr-2" />
              <span>{arvore.co2_absorvido} kg CO₂</span>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>Crescimento</span>
              <span>{progressoCrescimento}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="h-2 rounded-full bg-green-500"
                style={{ width: `${progressoCrescimento}%` }}
              ></div>
            </div>
          </div>

          <div className="text-xs text-gray-500">
            📍 {arvore.localizacao.endereco}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userCoins={userCoins} userName="Maria Silva" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header da página */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Link href="/" className="mr-4">
              <ArrowLeft className="w-6 h-6 text-gray-600 hover:text-gray-800" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-800 flex items-center">
                🌳 Plantio de Árvores
              </h1>
              <p className="text-gray-600">
                Plante árvores pela cidade e ganhe moedas ajudando o meio
                ambiente
              </p>
            </div>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <Trees className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">
                  {minhasArvores.length}
                </p>
                <p className="text-sm text-gray-600">Árvores Plantadas</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">
                  {Math.round(
                    minhasArvores.reduce(
                      (acc, arvore) => acc + arvore.co2_absorvido,
                      0
                    )
                  )}
                </p>
                <p className="text-sm text-gray-600">kg CO₂ Absorvido</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center">
                <Coins className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">
                  {minhasArvores.reduce(
                    (acc, arvore) => acc + arvore.recompensa_moedas,
                    0
                  )}
                </p>
                <p className="text-sm text-gray-600">Moedas Ganhas</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">1,247</p>
                <p className="text-sm text-gray-600">Total na Cidade</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-1">
            <div className="flex space-x-1">
              <button
                onClick={() => setActiveTab("plantar")}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
                  activeTab === "plantar"
                    ? "bg-green-500 text-white"
                    : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                <Trees className="w-5 h-5" />
                <span>Plantar Nova</span>
              </button>
              <button
                onClick={() => setActiveTab("minhas")}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
                  activeTab === "minhas"
                    ? "bg-green-500 text-white"
                    : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                <Leaf className="w-5 h-5" />
                <span>Minhas Árvores ({minhasArvores.length})</span>
              </button>
              <button
                onClick={() => setActiveTab("especies")}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
                  activeTab === "especies"
                    ? "bg-green-500 text-white"
                    : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                <Award className="w-5 h-5" />
                <span>Espécies</span>
              </button>
              <button
                onClick={() => setActiveTab("mapa")}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
                  activeTab === "mapa"
                    ? "bg-green-500 text-white"
                    : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                <MapPin className="w-5 h-5" />
                <span>Mapa</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Conteúdo principal */}
          <div className="lg:col-span-2">
            {activeTab === "plantar" && (
              <div className="space-y-6">
                {/* Seleção de Local */}
                <div>
                  <h2 className="text-lg font-semibold text-gray-800 mb-4">
                    1. Escolha o Local
                  </h2>

                  {/* Filtros */}
                  <div className="flex space-x-4 mb-4">
                    <select
                      value={filterBairro}
                      onChange={(e) => setFilterBairro(e.target.value)}
                      className="px-4 py-2 border text-gray-900 border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Todos os bairros</option>
                      {bairros.map((bairro) => (
                        <option key={bairro} value={bairro}>
                          {bairro}
                        </option>
                      ))}
                    </select>

                    <select
                      value={filterTipo}
                      onChange={(e) => setFilterTipo(e.target.value)}
                      className="px-4 py-2 border text-gray-900 border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Todos os tipos</option>
                      {tiposLocal.map((tipo) => (
                        <option key={tipo.id} value={tipo.id}>
                          {tipo.nome}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-4">
                    {locaisFiltrados.map((local) => (
                      <LocalCard key={local.id} local={local} />
                    ))}
                  </div>
                </div>

                {/* Seleção de Espécie */}
                {localSelecionado && (
                  <div>
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">
                      2. Escolha a Espécie
                    </h2>
                    <div className="space-y-4">
                      {especies
                        .filter((especie) =>
                          localSelecionado.especie_recomendada.includes(
                            especie.nome
                          )
                        )
                        .map((especie) => (
                          <EspecieCard key={especie.id} especie={especie} />
                        ))}
                    </div>
                  </div>
                )}

                {/* Botão de Plantio */}
                {localSelecionado && especieSelecionada && (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-green-800 mb-4">
                      Pronto para Plantar!
                    </h3>
                    <div className="space-y-2 text-sm text-green-700 mb-4">
                      <p>
                        <strong>Local:</strong> {localSelecionado.nome}
                      </p>
                      <p>
                        <strong>Espécie:</strong> {especieSelecionada.nome}
                      </p>
                      <p>
                        <strong>Recompensa:</strong>{" "}
                        {localSelecionado.recompensa_base +
                          especieSelecionada.recompensa_extra}{" "}
                        moedas
                      </p>
                    </div>
                    <button
                      onClick={iniciarPlantio}
                      className="w-full bg-green-500 hover:bg-green-600 text-white py-3 px-6 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                    >
                      <Trees className="w-5 h-5" />
                      <span>Iniciar Plantio</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === "minhas" && (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-800">
                  Minhas Árvores
                </h2>
                <div className="space-y-4">
                  {minhasArvores.map((arvore) => (
                    <ArvoreCard key={arvore.id} arvore={arvore} />
                  ))}
                </div>
              </div>
            )}

            {activeTab === "especies" && (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-800">
                  Espécies Disponíveis
                </h2>
                <div className="space-y-4">
                  {especies.map((especie) => (
                    <EspecieCard key={especie.id} especie={especie} />
                  ))}
                </div>
              </div>
            )}

            {activeTab === "mapa" && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">
                  Mapa de Locais
                </h2>

                {/* Simulação de mapa */}
                <div className="bg-green-100 rounded-lg h-96 flex items-center justify-center relative">
                  <p className="text-green-700 font-medium">
                    🗺️ Mapa Interativo
                  </p>

                  {/* Pontos no mapa */}
                  <div className="absolute top-8 left-8 bg-green-500 w-4 h-4 rounded-full animate-pulse"></div>
                  <div className="absolute top-16 right-12 bg-blue-500 w-4 h-4 rounded-full animate-pulse"></div>
                  <div className="absolute bottom-12 left-16 bg-yellow-500 w-4 h-4 rounded-full animate-pulse"></div>
                  <div className="absolute bottom-8 right-8 bg-red-500 w-4 h-4 rounded-full animate-pulse"></div>

                  <div className="absolute bottom-4 left-4 bg-white rounded-lg p-2 shadow-sm text-xs">
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Praças</span>
                    </div>
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Parques</span>
                    </div>
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span>Escolas</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span>Hospitais</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="font-medium text-gray-800 mb-2">
                    Locais Próximos
                  </h3>
                  <div className="space-y-2">
                    {locaisPlantio.slice(0, 3).map((local) => {
                      const tipoInfo = tiposLocal.find(
                        (t) => t.id === local.tipo
                      )!;
                      return (
                        <div
                          key={local.id}
                          className="flex items-center justify-between p-3 text-gray-900 bg-gray-50 rounded-lg"
                        >
                          <div className="flex items-center space-x-3">
                            <span className="text-lg">{tipoInfo.icon}</span>
                            <div>
                              <p className="font-medium text-sm">
                                {local.nome}
                              </p>
                              <p className="text-xs text-gray-500">
                                {local.endereco}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-500">2.3 km</p>
                            <p className="text-xs text-green-600">
                              {local.vagas_restantes} vagas
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Painel Lateral */}
          <div className="space-y-6">
            {/* Resumo da Seleção */}
            {activeTab === "plantar" &&
              (localSelecionado || especieSelecionada) && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Seleção Atual
                  </h3>

                  {localSelecionado && (
                    <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-medium text-blue-800 mb-2">
                        📍 Local Selecionado
                      </h4>
                      <p className="text-blue-700 text-sm">
                        {localSelecionado.nome}
                      </p>
                      <p className="text-blue-600 text-xs">
                        {localSelecionado.endereco}
                      </p>
                    </div>
                  )}

                  {especieSelecionada && (
                    <div className="mb-4 p-4 bg-green-50 rounded-lg">
                      <h4 className="font-medium text-green-800 mb-2">
                        🌱 Espécie Selecionada
                      </h4>
                      <p className="text-green-700 text-sm">
                        {especieSelecionada.nome}
                      </p>
                      <p className="text-green-600 text-xs">
                        {especieSelecionada.nome_cientifico}
                      </p>
                    </div>
                  )}

                  {localSelecionado && especieSelecionada && (
                    <div className="p-4 bg-yellow-50 rounded-lg">
                      <h4 className="font-medium text-yellow-800 mb-2">
                        🪙 Recompensa Total
                      </h4>
                      <p className="text-yellow-700 font-bold">
                        {localSelecionado.recompensa_base +
                          especieSelecionada.recompensa_extra}{" "}
                        moedas
                      </p>
                      <p className="text-xs text-yellow-600 mt-1">
                        Base: {localSelecionado.recompensa_base} + Bônus:{" "}
                        {especieSelecionada.recompensa_extra}
                      </p>
                    </div>
                  )}
                </div>
              )}

            {/* Ranking de Plantadores */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
                Top Plantadores
              </h3>

              <div className="space-y-3">
                {[
                  { nome: "João Silva", arvores: 15, posicao: 1 },
                  { nome: "Maria Silva", arvores: 12, posicao: 2 },
                  { nome: "Ana Costa", arvores: 8, posicao: 3 },
                  { nome: "Carlos Lima", arvores: 6, posicao: 4 },
                ].map((usuario) => (
                  <div
                    key={usuario.nome}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          usuario.posicao === 1
                            ? "bg-yellow-500 text-white"
                            : usuario.posicao === 2
                            ? "bg-gray-400 text-white"
                            : usuario.posicao === 3
                            ? "bg-orange-400 text-white"
                            : "bg-gray-200 text-gray-600"
                        }`}
                      >
                        {usuario.posicao}
                      </div>
                      <span
                        className={`text-sm ${
                          usuario.nome === "Maria Silva"
                            ? "font-bold text-green-700"
                            : "text-gray-700"
                        }`}
                      >
                        {usuario.nome}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-gray-600">
                      {usuario.arvores} 🌳
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Meta Ambiental */}
            <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-xl border border-green-200 p-6">
              <h3 className="text-lg font-semibold text-green-800 mb-3 flex items-center">
                <Target className="w-5 h-5 mr-2" />
                Meta da Cidade 2025
              </h3>

              <div className="mb-4">
                <div className="flex items-center justify-between text-sm text-green-700 mb-2">
                  <span>Progresso</span>
                  <span>1.247 / 5.000 árvores</span>
                </div>
                <div className="w-full bg-green-200 rounded-full h-3">
                  <div
                    className="h-3 rounded-full bg-green-500"
                    style={{ width: "25%" }}
                  ></div>
                </div>
              </div>

              <p className="text-green-700 text-sm mb-3">
                Juntos, vamos plantar 5.000 árvores até o final de 2025! Cada
                árvore faz a diferença.
              </p>

              <div className="text-xs text-green-600">
                <p>🌍 Objetivo: Compensar 50 toneladas de CO₂</p>
                <p>🏆 Recompensa especial ao atingir a meta!</p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal de Plantio */}
        {showPlantioModal && localSelecionado && especieSelecionada && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-lg w-full p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white text-3xl mx-auto mb-4">
                  🌱
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Finalizar Plantio
                </h3>
                <p className="text-gray-600">
                  {especieSelecionada.nome} - {localSelecionado.nome}
                </p>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome da Árvore
                  </label>
                  <input
                    type="text"
                    value={nomeArvore}
                    onChange={(e) => setNomeArvore(e.target.value)}
                    placeholder="Dê um nome especial à sua árvore"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Foto do Plantio (Opcional)
                  </label>
                  <button
                    onClick={() => setShowCameraModal(true)}
                    className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-400 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Camera className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">
                      {foto ? "Foto capturada!" : "Tirar foto do plantio"}
                    </span>
                  </button>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <h4 className="font-medium text-green-800 mb-2">
                  Resumo do Plantio
                </h4>
                <div className="space-y-1 text-sm text-green-700">
                  <div className="flex justify-between">
                    <span>Local:</span>
                    <span>{localSelecionado.nome}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Espécie:</span>
                    <span>{especieSelecionada.nome}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>CO₂ anual:</span>
                    <span>{especieSelecionada.co2_anual} kg</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span>Recompensa:</span>
                    <span>
                      {localSelecionado.recompensa_base +
                        especieSelecionada.recompensa_extra}{" "}
                      moedas
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowPlantioModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmarPlantio}
                  disabled={!nomeArvore}
                  className="flex-1 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  <Trees className="w-4 h-4" />
                  <span>Plantar Árvore!</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal de Camera (Simulado) */}
        {showCameraModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
                Capturar Foto
              </h3>

              <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center mb-6">
                <div className="text-center">
                  <Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">Interface da Câmera</p>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowCameraModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => {
                    setFoto("📸");
                    setShowCameraModal(false);
                  }}
                  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-lg font-medium transition-colors"
                >
                  Capturar
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
