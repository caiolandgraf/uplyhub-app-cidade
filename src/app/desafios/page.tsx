"use client";

import { useState } from "react";
import Header from "@/components/Header";
import {
  ArrowLeft,
  Trophy,
  Target,
  Heart,
  Calendar,
  Coins,
  Play,
  Check,
} from "lucide-react";
import Link from "next/link";

interface Desafio {
  id: string;
  titulo: string;
  descricao: string;
  categoria: "cardio" | "forca" | "flexibilidade" | "nutricao" | "mental";
  dificuldade: "facil" | "medio" | "dificil";
  duracao_dias: number;
  recompensa_moedas: number;
  meta_diaria: string;
  progresso_atual: number;
  progresso_total: number;
  status: "disponivel" | "ativo" | "concluido" | "perdido";
  data_inicio?: string;
  data_fim?: string;
  icone: string;
  cor: string;
}

interface AtividadeDiaria {
  id: string;
  desafio_id: string;
  data: string;
  meta: string;
  concluida: boolean;
  valor_registrado?: number;
  recompensa: number;
}

export default function DesafiosSaudePage() {
  const [userCoins, setUserCoins] = useState(150);
  const [activeTab, setActiveTab] = useState<
    "disponivel" | "ativo" | "historico"
  >("disponivel");
  const [desafioSelecionado, setDesafioSelecionado] = useState<Desafio | null>(
    null
  );
  const [showModal, setShowModal] = useState(false);
  const [showRegistroModal, setShowRegistroModal] = useState(false);
  const [atividadeRegistro, setAtividadeRegistro] =
    useState<AtividadeDiaria | null>(null);
  const [valorRegistro, setValorRegistro] = useState("");

  // Mock data - desafios de saúde
  const desafios: Desafio[] = [
    {
      id: "1",
      titulo: "Caminhada Diária",
      descricao:
        "Caminhe pelo menos 5.000 passos todos os dias durante uma semana",
      categoria: "cardio",
      dificuldade: "facil",
      duracao_dias: 7,
      recompensa_moedas: 50,
      meta_diaria: "5.000 passos",
      progresso_atual: 3,
      progresso_total: 7,
      status: "ativo",
      data_inicio: "2025-09-07",
      data_fim: "2025-09-14",
      icone: "🚶‍♂️",
      cor: "bg-green-500",
    },
    {
      id: "2",
      titulo: "Hidratação Consciente",
      descricao:
        "Beba pelo menos 2 litros de água todos os dias durante 2 semanas",
      categoria: "nutricao",
      dificuldade: "facil",
      duracao_dias: 14,
      recompensa_moedas: 75,
      meta_diaria: "2 litros de água",
      progresso_atual: 0,
      progresso_total: 14,
      status: "disponivel",
      icone: "💧",
      cor: "bg-blue-500",
    },
    {
      id: "3",
      titulo: "Exercícios de Força",
      descricao: "Realize 30 flexões todos os dias durante 10 dias",
      categoria: "forca",
      dificuldade: "medio",
      duracao_dias: 10,
      recompensa_moedas: 100,
      meta_diaria: "30 flexões",
      progresso_atual: 0,
      progresso_total: 10,
      status: "disponivel",
      icone: "💪",
      cor: "bg-red-500",
    },
    {
      id: "4",
      titulo: "Yoga Matinal",
      descricao: "Pratique 15 minutos de yoga todas as manhãs por 1 semana",
      categoria: "flexibilidade",
      dificuldade: "facil",
      duracao_dias: 7,
      recompensa_moedas: 60,
      meta_diaria: "15 min de yoga",
      progresso_atual: 0,
      progresso_total: 7,
      status: "disponivel",
      icone: "🧘‍♀️",
      cor: "bg-purple-500",
    },
    {
      id: "5",
      titulo: "Meditação Diária",
      descricao: "Medite por 10 minutos todos os dias durante 2 semanas",
      categoria: "mental",
      dificuldade: "medio",
      duracao_dias: 14,
      recompensa_moedas: 120,
      meta_diaria: "10 min de meditação",
      progresso_atual: 14,
      progresso_total: 14,
      status: "concluido",
      data_inicio: "2025-08-15",
      data_fim: "2025-08-29",
      icone: "🧠",
      cor: "bg-indigo-500",
    },
    {
      id: "6",
      titulo: "Corrida de Resistência",
      descricao: "Corra 3km todos os dias durante 1 semana",
      categoria: "cardio",
      dificuldade: "dificil",
      duracao_dias: 7,
      recompensa_moedas: 150,
      meta_diaria: "Correr 3km",
      progresso_atual: 5,
      progresso_total: 7,
      status: "perdido",
      data_inicio: "2025-08-20",
      data_fim: "2025-08-27",
      icone: "🏃‍♂️",
      cor: "bg-orange-500",
    },
  ];

  // Atividades diárias (para desafios ativos)
  const atividadesDiarias: AtividadeDiaria[] = [
    {
      id: "1",
      desafio_id: "1",
      data: "2025-09-13",
      meta: "5.000 passos",
      concluida: false,
      recompensa: 7,
    },
    {
      id: "2",
      desafio_id: "1",
      data: "2025-09-12",
      meta: "5.000 passos",
      concluida: true,
      valor_registrado: 6200,
      recompensa: 7,
    },
    {
      id: "3",
      desafio_id: "1",
      data: "2025-09-11",
      meta: "5.000 passos",
      concluida: true,
      valor_registrado: 5800,
      recompensa: 7,
    },
  ];

  const categorias = [
    {
      id: "cardio",
      nome: "Cardio",
      icon: "❤️",
      cor: "bg-red-100 text-red-700",
    },
    {
      id: "forca",
      nome: "Força",
      icon: "💪",
      cor: "bg-orange-100 text-orange-700",
    },
    {
      id: "flexibilidade",
      nome: "Flexibilidade",
      icon: "🤸‍♀️",
      cor: "bg-purple-100 text-purple-700",
    },
    {
      id: "nutricao",
      nome: "Nutrição",
      icon: "🥗",
      cor: "bg-green-100 text-green-700",
    },
    {
      id: "mental",
      nome: "Mental",
      icon: "🧠",
      cor: "bg-blue-100 text-blue-700",
    },
  ];

  const dificuldades = {
    facil: { nome: "Fácil", cor: "bg-green-100 text-green-800", estrelas: 1 },
    medio: { nome: "Médio", cor: "bg-yellow-100 text-yellow-800", estrelas: 2 },
    dificil: { nome: "Difícil", cor: "bg-red-100 text-red-800", estrelas: 3 },
  };

  const desafiosDisponiveis = desafios.filter((d) => d.status === "disponivel");
  const desafiosAtivos = desafios.filter((d) => d.status === "ativo");
  const desafiosHistorico = desafios.filter(
    (d) => d.status === "concluido" || d.status === "perdido"
  );

  const iniciarDesafio = (desafio: Desafio) => {
    setDesafioSelecionado(desafio);
    setShowModal(true);
  };

  const confirmarInicioDesafio = () => {
    if (desafioSelecionado) {
      // Simular início do desafio
      alert(
        `Desafio "${desafioSelecionado.titulo}" iniciado com sucesso! Boa sorte!`
      );
      setShowModal(false);
      setDesafioSelecionado(null);
    }
  };

  const registrarAtividade = (atividade: AtividadeDiaria) => {
    setAtividadeRegistro(atividade);
    setShowRegistroModal(true);
  };

  const confirmarRegistro = () => {
    if (atividadeRegistro && valorRegistro) {
      setUserCoins((prev) => prev + atividadeRegistro.recompensa);
      alert(
        `Atividade registrada! Você ganhou ${atividadeRegistro.recompensa} moedas!`
      );
      setShowRegistroModal(false);
      setAtividadeRegistro(null);
      setValorRegistro("");
    }
  };

  const getCategoriaInfo = (categoria: string) => {
    return categorias.find((c) => c.id === categoria) || categorias[0];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR");
  };

  const calcularProgressoPercentual = (atual: number, total: number) => {
    return Math.round((atual / total) * 100);
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case "disponivel":
        return { texto: "Disponível", cor: "bg-blue-100 text-blue-800" };
      case "ativo":
        return { texto: "Em Andamento", cor: "bg-green-100 text-green-800" };
      case "concluido":
        return { texto: "Concluído", cor: "bg-green-100 text-green-800" };
      case "perdido":
        return { texto: "Não Concluído", cor: "bg-red-100 text-red-800" };
      default:
        return { texto: "Desconhecido", cor: "bg-gray-100 text-gray-800" };
    }
  };

  const DesafioCard = ({ desafio }: { desafio: Desafio }) => {
    const statusInfo = getStatusInfo(desafio.status);
    const categoriaInfo = getCategoriaInfo(desafio.categoria);
    const dificuldadeInfo = dificuldades[desafio.dificuldade];
    const progresso = calcularProgressoPercentual(
      desafio.progresso_atual,
      desafio.progresso_total
    );

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div
                className={`w-12 h-12 ${desafio.cor} rounded-lg flex items-center justify-center text-white text-2xl`}
              >
                {desafio.icone}
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  {desafio.titulo}
                </h3>
                <div className="flex items-center space-x-2 mt-1">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${categoriaInfo.cor}`}
                  >
                    {categoriaInfo.icon} {categoriaInfo.nome}
                  </span>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${dificuldadeInfo.cor}`}
                  >
                    {"⭐".repeat(dificuldadeInfo.estrelas)}{" "}
                    {dificuldadeInfo.nome}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-right">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${statusInfo.cor}`}
              >
                {statusInfo.texto}
              </span>
              <div className="mt-2 flex items-center text-yellow-600 font-bold">
                <Coins className="w-4 h-4 mr-1" />
                {desafio.recompensa_moedas}
              </div>
            </div>
          </div>

          <p className="text-gray-600 text-sm mb-4">{desafio.descricao}</p>

          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              <span>{desafio.duracao_dias} dias</span>
            </div>
            <div className="flex items-center">
              <Target className="w-4 h-4 mr-2" />
              <span>{desafio.meta_diaria}</span>
            </div>
          </div>

          {(desafio.status === "ativo" ||
            desafio.status === "concluido" ||
            desafio.status === "perdido") && (
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                <span>Progresso</span>
                <span>
                  {desafio.progresso_atual}/{desafio.progresso_total} dias
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    desafio.status === "concluido"
                      ? "bg-green-500"
                      : desafio.status === "perdido"
                      ? "bg-red-500"
                      : "bg-blue-500"
                  }`}
                  style={{ width: `${progresso}%` }}
                ></div>
              </div>
            </div>
          )}

          {desafio.data_inicio && desafio.data_fim && (
            <div className="text-xs text-gray-500 mb-4">
              {formatDate(desafio.data_inicio)} - {formatDate(desafio.data_fim)}
            </div>
          )}

          <div className="flex space-x-2">
            {desafio.status === "disponivel" && (
              <button
                onClick={() => iniciarDesafio(desafio)}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
              >
                <Play className="w-4 h-4" />
                <span>Iniciar Desafio</span>
              </button>
            )}

            {desafio.status === "ativo" && (
              <button
                onClick={() => setDesafioSelecionado(desafio)}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
              >
                <Target className="w-4 h-4" />
                <span>Ver Progresso</span>
              </button>
            )}

            {desafio.status === "concluido" && (
              <div className="flex-1 bg-green-100 text-green-800 py-2 px-4 rounded-lg font-medium flex items-center justify-center space-x-2">
                <Check className="w-4 h-4" />
                <span>Concluído</span>
              </div>
            )}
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
                💪 Desafios de Saúde
              </h1>
              <p className="text-gray-600">
                Complete desafios e ganhe moedas cuidando da sua saúde
              </p>
            </div>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">
                  {
                    desafiosHistorico.filter((d) => d.status === "concluido")
                      .length
                  }
                </p>
                <p className="text-sm text-gray-600">Concluídos</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">
                  {desafiosAtivos.length}
                </p>
                <p className="text-sm text-gray-600">Em Andamento</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center">
                <Coins className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">245</p>
                <p className="text-sm text-gray-600">Moedas Ganhas</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">89</p>
                <p className="text-sm text-gray-600">Dias Ativos</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-1">
            <div className="flex space-x-1">
              <button
                onClick={() => setActiveTab("disponivel")}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
                  activeTab === "disponivel"
                    ? "bg-blue-500 text-white"
                    : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                <Play className="w-5 h-5" />
                <span>Disponíveis ({desafiosDisponiveis.length})</span>
              </button>
              <button
                onClick={() => setActiveTab("ativo")}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
                  activeTab === "ativo"
                    ? "bg-blue-500 text-white"
                    : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                <Target className="w-5 h-5" />
                <span>Ativos ({desafiosAtivos.length})</span>
              </button>
              <button
                onClick={() => setActiveTab("historico")}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
                  activeTab === "historico"
                    ? "bg-blue-500 text-white"
                    : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                <Trophy className="w-5 h-5" />
                <span>Histórico ({desafiosHistorico.length})</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lista de Desafios */}
          <div className="lg:col-span-2">
            {activeTab === "disponivel" && (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-800">
                  Desafios Disponíveis
                </h2>
                <div className="space-y-4">
                  {desafiosDisponiveis.map((desafio) => (
                    <DesafioCard key={desafio.id} desafio={desafio} />
                  ))}
                </div>
              </div>
            )}

            {activeTab === "ativo" && (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-800">
                  Desafios Ativos
                </h2>
                <div className="space-y-4">
                  {desafiosAtivos.map((desafio) => (
                    <DesafioCard key={desafio.id} desafio={desafio} />
                  ))}
                </div>
              </div>
            )}

            {activeTab === "historico" && (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-800">
                  Histórico de Desafios
                </h2>
                <div className="space-y-4">
                  {desafiosHistorico.map((desafio) => (
                    <DesafioCard key={desafio.id} desafio={desafio} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Painel Lateral */}
          <div className="space-y-6">
            {/* Atividades de Hoje */}
            {activeTab === "ativo" && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Atividades de Hoje
                </h3>

                <div className="space-y-3">
                  {atividadesDiarias
                    .filter((a) => a.data === "2025-09-13")
                    .map((atividade) => {
                      const desafio = desafios.find(
                        (d) => d.id === atividade.desafio_id
                      );
                      return (
                        <div
                          key={atividade.id}
                          className="border border-gray-200 rounded-lg p-4"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <span className="text-xl">{desafio?.icone}</span>
                              <div>
                                <p className="font-medium text-gray-800">
                                  {desafio?.titulo}
                                </p>
                                <p className="text-sm text-gray-600">
                                  {atividade.meta}
                                </p>
                              </div>
                            </div>

                            {atividade.concluida ? (
                              <div className="flex items-center text-green-600">
                                <Check className="w-5 h-5 mr-1" />
                                <span className="text-sm font-medium">
                                  Concluída
                                </span>
                              </div>
                            ) : (
                              <button
                                onClick={() => registrarAtividade(atividade)}
                                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm font-medium transition-colors"
                              >
                                Registrar
                              </button>
                            )}
                          </div>

                          {atividade.concluida &&
                            atividade.valor_registrado && (
                              <p className="text-xs text-gray-500">
                                Registrado:{" "}
                                {atividade.valor_registrado.toLocaleString()} |
                                +{atividade.recompensa} moedas
                              </p>
                            )}
                        </div>
                      );
                    })}
                </div>
              </div>
            )}

            {/* Categorias */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Categorias
              </h3>

              <div className="space-y-2">
                {categorias.map((categoria) => {
                  const count = desafios.filter(
                    (d) => d.categoria === categoria.id
                  ).length;
                  return (
                    <div
                      key={categoria.id}
                      className={`p-3 rounded-lg ${categoria.cor}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">{categoria.icon}</span>
                          <span className="font-medium">{categoria.nome}</span>
                        </div>
                        <span className="text-sm font-bold">{count}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dicas de Saúde */}
            <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-xl border border-green-200 p-6">
              <h3 className="text-lg font-semibold text-green-800 mb-3">
                💡 Dica de Saúde
              </h3>
              <p className="text-green-700 text-sm mb-3">
                Manter uma rotina de exercícios regulares não apenas melhora sua
                forma física, mas também aumenta a energia e melhora o humor!
              </p>
              <div className="text-xs text-green-600">
                Fonte: Organização Mundial da Saúde (OMS)
              </div>
            </div>
          </div>
        </div>

        {/* Modal de Início de Desafio */}
        {showModal && desafioSelecionado && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <div className="text-center mb-6">
                <div
                  className={`w-16 h-16 ${desafioSelecionado.cor} rounded-full flex items-center justify-center text-white text-3xl mx-auto mb-4`}
                >
                  {desafioSelecionado.icone}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Iniciar Desafio
                </h3>
                <p className="text-gray-600">{desafioSelecionado.titulo}</p>
              </div>

              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Duração:</span>
                  <span className="font-medium text-gray-900">
                    {desafioSelecionado.duracao_dias} dias
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Meta diária:</span>
                  <span className="font-medium text-gray-900">
                    {desafioSelecionado.meta_diaria}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Recompensa:</span>
                  <span className="font-medium text-yellow-600 flex items-center">
                    <Coins className="w-4 h-4 mr-1" />
                    {desafioSelecionado.recompensa_moedas} moedas
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Dificuldade:</span>
                  <span className="font-medium text-gray-900">
                    {"⭐".repeat(
                      dificuldades[desafioSelecionado.dificuldade].estrelas
                    )}{" "}
                    {dificuldades[desafioSelecionado.dificuldade].nome}
                  </span>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-6">
                <p className="text-yellow-800 text-sm">
                  <strong>Lembre-se:</strong> Você precisa cumprir a meta todos
                  os dias para ganhar a recompensa completa!
                </p>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmarInicioDesafio}
                  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-lg font-medium transition-colors"
                >
                  Iniciar Desafio!
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal de Registro de Atividade */}
        {showRegistroModal && atividadeRegistro && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
                Registrar Atividade
              </h3>

              <div className="text-center mb-6">
                <p className="text-gray-600">{atividadeRegistro.meta}</p>
                <p className="text-sm text-gray-500">
                  Hoje, {formatDate(atividadeRegistro.data)}
                </p>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Valor Realizado
                </label>
                <input
                  type="number"
                  value={valorRegistro}
                  onChange={(e) => setValorRegistro(e.target.value)}
                  placeholder="Ex: 6500"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Registre o valor que você conseguiu realizar
                </p>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowRegistroModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmarRegistro}
                  disabled={!valorRegistro}
                  className="flex-1 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-3 rounded-lg font-medium transition-colors"
                >
                  Registrar +{atividadeRegistro.recompensa} 🪙
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
