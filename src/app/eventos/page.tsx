"use client";

import { useState } from "react";
import Header from "@/components/Header";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Clock,
  Users,
  Search,
  Ticket,
} from "lucide-react";
import Link from "next/link";

interface Evento {
  id: string;
  titulo: string;
  descricao: string;
  data_inicio: string;
  data_fim: string;
  horario_inicio: string;
  horario_fim: string;
  local: string;
  endereco: string;
  categoria: "cultura" | "esporte" | "educacao" | "saude" | "lazer" | "governo";
  organizador: string;
  preco: number;
  vagas_total: number;
  vagas_ocupadas: number;
  status: "aberto" | "lotado" | "cancelado" | "finalizado";
  imagem?: string;
  tags: string[];
  classificacao_etaria: string;
}

export default function EventosPage() {
  const [eventoSelecionado, setEventoSelecionado] = useState<Evento | null>(
    null
  );
  const [filtroCategoria, setFiltroCategoria] = useState<string>("todas");
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);

  // Mock data - eventos da cidade
  const eventos: Evento[] = [
    {
      id: "1",
      titulo: "Festival de Música de Inverno",
      descricao:
        "Grande festival com artistas locais e nacionais, food trucks e muito entretenimento para toda família.",
      data_inicio: "2025-09-20",
      data_fim: "2025-09-22",
      horario_inicio: "18:00",
      horario_fim: "23:00",
      local: "Parque Municipal",
      endereco: "Av. das Árvores, 1000 - Zona Oeste",
      categoria: "cultura",
      organizador: "Prefeitura Municipal",
      preco: 0,
      vagas_total: 5000,
      vagas_ocupadas: 3200,
      status: "aberto",
      tags: ["música", "festival", "grátis", "família"],
      classificacao_etaria: "Livre",
    },
    {
      id: "2",
      titulo: "Corrida do Servidor Público",
      descricao:
        "Corrida de 5km e 10km para servidores públicos e comunidade em geral. Premiação para os primeiros colocados.",
      data_inicio: "2025-09-15",
      data_fim: "2025-09-15",
      horario_inicio: "07:00",
      horario_fim: "11:00",
      local: "Centro Esportivo Municipal",
      endereco: "Rua do Esporte, 200 - Centro",
      categoria: "esporte",
      organizador: "Secretaria de Esportes",
      preco: 25,
      vagas_total: 500,
      vagas_ocupadas: 480,
      status: "lotado",
      tags: ["corrida", "esporte", "saúde"],
      classificacao_etaria: "16 anos",
    },
    {
      id: "3",
      titulo: "Palestra: Educação Financeira",
      descricao:
        "Aprenda a organizar suas finanças pessoais e fazer investimentos inteligentes com especialistas.",
      data_inicio: "2025-09-18",
      data_fim: "2025-09-18",
      horario_inicio: "19:00",
      horario_fim: "21:00",
      local: "Auditório da Prefeitura",
      endereco: "Rua da Administração, 100 - Centro",
      categoria: "educacao",
      organizador: "Secretaria de Desenvolvimento",
      preco: 0,
      vagas_total: 200,
      vagas_ocupadas: 85,
      status: "aberto",
      tags: ["educação", "finanças", "grátis"],
      classificacao_etaria: "18 anos",
    },
    {
      id: "4",
      titulo: "Campanha de Vacinação - Gripe",
      descricao:
        "Vacinação gratuita contra gripe para idosos, gestantes, crianças e profissionais de saúde.",
      data_inicio: "2025-09-14",
      data_fim: "2025-09-30",
      horario_inicio: "08:00",
      horario_fim: "17:00",
      local: "UBS Centro",
      endereco: "Rua Principal, 500 - Centro",
      categoria: "saude",
      organizador: "Secretaria de Saúde",
      preco: 0,
      vagas_total: 2000,
      vagas_ocupadas: 1200,
      status: "aberto",
      tags: ["vacina", "saúde", "grátis", "prevenção"],
      classificacao_etaria: "Conforme protocolo",
    },
    {
      id: "5",
      titulo: "Cinema no Parque",
      descricao:
        "Sessão de cinema ao ar livre com filmes clássicos e pipoca gratuita. Tragam suas cadeiras e mantas!",
      data_inicio: "2025-09-21",
      data_fim: "2025-09-21",
      horario_inicio: "20:00",
      horario_fim: "22:30",
      local: "Praça da Liberdade",
      endereco: "Praça da Liberdade, s/n - Centro",
      categoria: "lazer",
      organizador: "Secretaria de Cultura",
      preco: 0,
      vagas_total: 300,
      vagas_ocupadas: 150,
      status: "aberto",
      tags: ["cinema", "cultura", "grátis", "família"],
      classificacao_etaria: "Livre",
    },
    {
      id: "6",
      titulo: "Audiência Pública - Orçamento 2026",
      descricao:
        "Apresentação e discussão da proposta orçamentária para 2026. Participação da comunidade é fundamental.",
      data_inicio: "2025-09-25",
      data_fim: "2025-09-25",
      horario_inicio: "19:00",
      horario_fim: "22:00",
      local: "Câmara Municipal",
      endereco: "Av. Democracia, 300 - Centro",
      categoria: "governo",
      organizador: "Câmara Municipal",
      preco: 0,
      vagas_total: 150,
      vagas_ocupadas: 45,
      status: "aberto",
      tags: ["política", "orçamento", "participação"],
      classificacao_etaria: "18 anos",
    },
  ];

  const categorias = [
    { id: "todas", nome: "Todas", icon: "🏛️", count: eventos.length },
    {
      id: "cultura",
      nome: "Cultura",
      icon: "🎭",
      count: eventos.filter((e) => e.categoria === "cultura").length,
    },
    {
      id: "esporte",
      nome: "Esporte",
      icon: "⚽",
      count: eventos.filter((e) => e.categoria === "esporte").length,
    },
    {
      id: "educacao",
      nome: "Educação",
      icon: "📚",
      count: eventos.filter((e) => e.categoria === "educacao").length,
    },
    {
      id: "saude",
      nome: "Saúde",
      icon: "🏥",
      count: eventos.filter((e) => e.categoria === "saude").length,
    },
    {
      id: "lazer",
      nome: "Lazer",
      icon: "🎪",
      count: eventos.filter((e) => e.categoria === "lazer").length,
    },
    {
      id: "governo",
      nome: "Governo",
      icon: "🏛️",
      count: eventos.filter((e) => e.categoria === "governo").length,
    },
  ];

  const eventosFiltrados = eventos.filter((evento) => {
    const matchesSearch =
      evento.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      evento.descricao.toLowerCase().includes(searchTerm.toLowerCase()) ||
      evento.local.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      filtroCategoria === "todas" || evento.categoria === filtroCategoria;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "aberto":
        return "bg-green-100 text-green-800 border-green-200";
      case "lotado":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "cancelado":
        return "bg-red-100 text-red-800 border-red-200";
      case "finalizado":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "aberto":
        return "Inscrições Abertas";
      case "lotado":
        return "Lotado";
      case "cancelado":
        return "Cancelado";
      case "finalizado":
        return "Finalizado";
      default:
        return "Desconhecido";
    }
  };

  const getCategoriaInfo = (categoria: string) => {
    const cat = categorias.find((c) => c.id === categoria);
    return cat ? cat : { icon: "📅", nome: categoria };
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const isEventoProximo = (dataInicio: string) => {
    const hoje = new Date();
    const dataEvento = new Date(dataInicio);
    const diffTime = dataEvento.getTime() - hoje.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7 && diffDays >= 0;
  };

  const handleInscrever = (evento: Evento) => {
    if (
      evento.status === "aberto" &&
      evento.vagas_ocupadas < evento.vagas_total
    ) {
      setShowModal(true);
      setEventoSelecionado(evento);
    }
  };

  const confirmarInscricao = () => {
    if (eventoSelecionado) {
      alert(
        `Inscrição realizada com sucesso no evento: ${eventoSelecionado.titulo}`
      );
      setShowModal(false);
      setEventoSelecionado(null);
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
                🎉 Eventos da Cidade
              </h1>
              <p className="text-gray-600">
                Descubra e participe dos eventos municipais
              </p>
            </div>
          </div>
        </div>

        {/* Filtros por Categoria */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {categorias.map((categoria) => (
              <button
                key={categoria.id}
                onClick={() => setFiltroCategoria(categoria.id)}
                className={`p-3 rounded-lg border text-center transition-colors text-gray-900 ${
                  filtroCategoria === categoria.id
                    ? "bg-blue-50 border-blue-300 text-blue-700"
                    : "bg-gray-50 border-gray-200 hover:bg-gray-100"
                }`}
              >
                <span className="text-2xl block mb-1">{categoria.icon}</span>
                <span className="text-xs font-medium block">
                  {categoria.nome}
                </span>
                <span className="text-xs text-gray-500">
                  ({categoria.count})
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Busca */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar eventos por título, descrição ou local..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 text-gray-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lista de Eventos */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800">
                Eventos Encontrados ({eventosFiltrados.length})
              </h2>
            </div>

            {eventosFiltrados.length === 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">
                  Nenhum evento encontrado
                </h3>
                <p className="text-gray-500">
                  Tente ajustar os filtros ou termo de busca
                </p>
              </div>
            )}

            <div className="space-y-4">
              {eventosFiltrados.map((evento) => (
                <div
                  key={evento.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-2xl">
                            {getCategoriaInfo(evento.categoria).icon}
                          </span>
                          <div>
                            <h3 className="font-semibold text-lg text-gray-800">
                              {evento.titulo}
                            </h3>
                            {isEventoProximo(evento.data_inicio) && (
                              <span className="inline-block px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                                Em breve!
                              </span>
                            )}
                          </div>
                        </div>

                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                          {evento.descricao}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-600 mb-4">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-2" />
                            <span>
                              {formatDate(evento.data_inicio)}
                              {evento.data_fim !== evento.data_inicio &&
                                ` - ${formatDate(evento.data_fim)}`}
                            </span>
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-2" />
                            <span>
                              {evento.horario_inicio} - {evento.horario_fim}
                            </span>
                          </div>
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-2" />
                            <span>{evento.local}</span>
                          </div>
                          <div className="flex items-center">
                            <Users className="w-4 h-4 mr-2" />
                            <span>
                              {evento.vagas_total - evento.vagas_ocupadas}/
                              {evento.vagas_total} vagas
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {evento.tags.map((tag, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="text-right ml-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                            evento.status
                          )}`}
                        >
                          {getStatusText(evento.status)}
                        </span>

                        <div className="mt-2 text-right">
                          {evento.preco === 0 ? (
                            <div className="text-lg font-bold text-green-600">
                              GRÁTIS
                            </div>
                          ) : (
                            <div className="text-lg font-bold text-gray-800">
                              R$ {evento.preco.toFixed(2)}
                            </div>
                          )}
                          <div className="text-xs text-gray-500">
                            {evento.classificacao_etaria}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Organizado por:</span>{" "}
                        {evento.organizador}
                      </div>

                      <div className="flex space-x-2">
                        <button
                          onClick={() => setEventoSelecionado(evento)}
                          className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium"
                        >
                          Ver Detalhes
                        </button>

                        {evento.status === "aberto" &&
                          evento.vagas_ocupadas < evento.vagas_total && (
                            <button
                              onClick={() => handleInscrever(evento)}
                              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors text-sm font-medium flex items-center space-x-1"
                            >
                              <Ticket className="w-4 h-4" />
                              <span>Inscrever-se</span>
                            </button>
                          )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Painel Lateral */}
          <div className="space-y-6">
            {eventoSelecionado ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">
                    Detalhes do Evento
                  </h3>
                  <button
                    onClick={() => setEventoSelecionado(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-2xl">
                        {getCategoriaInfo(eventoSelecionado.categoria).icon}
                      </span>
                      <h4 className="font-semibold text-gray-800">
                        {eventoSelecionado.titulo}
                      </h4>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                        eventoSelecionado.status
                      )}`}
                    >
                      {getStatusText(eventoSelecionado.status)}
                    </span>
                  </div>

                  <p className="text-gray-600 text-sm">
                    {eventoSelecionado.descricao}
                  </p>

                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-gray-700">
                        Data e Horário
                      </p>
                      <p className="text-sm text-gray-600">
                        {formatDate(eventoSelecionado.data_inicio)}
                        {eventoSelecionado.data_fim !==
                          eventoSelecionado.data_inicio &&
                          ` - ${formatDate(eventoSelecionado.data_fim)}`}
                      </p>
                      <p className="text-sm text-gray-600">
                        {eventoSelecionado.horario_inicio} às{" "}
                        {eventoSelecionado.horario_fim}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-700">Local</p>
                      <p className="text-sm text-gray-600">
                        {eventoSelecionado.local}
                      </p>
                      <p className="text-sm text-gray-500">
                        {eventoSelecionado.endereco}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-700">Vagas</p>
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full"
                            style={{
                              width: `${
                                (eventoSelecionado.vagas_ocupadas /
                                  eventoSelecionado.vagas_total) *
                                100
                              }%`,
                            }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600">
                          {eventoSelecionado.vagas_total -
                            eventoSelecionado.vagas_ocupadas}{" "}
                          disponíveis
                        </span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-700">Preço</p>
                      <p className="text-lg font-bold text-gray-800">
                        {eventoSelecionado.preco === 0
                          ? "GRÁTIS"
                          : `R$ ${eventoSelecionado.preco.toFixed(2)}`}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-700">
                        Classificação Etária
                      </p>
                      <p className="text-sm text-gray-600">
                        {eventoSelecionado.classificacao_etaria}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-700">
                        Organizador
                      </p>
                      <p className="text-sm text-gray-600">
                        {eventoSelecionado.organizador}
                      </p>
                    </div>
                  </div>

                  {eventoSelecionado.status === "aberto" &&
                    eventoSelecionado.vagas_ocupadas <
                      eventoSelecionado.vagas_total && (
                      <div className="pt-4 space-y-2">
                        <button
                          onClick={() => handleInscrever(eventoSelecionado)}
                          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                        >
                          <Ticket className="w-5 h-5" />
                          <span>Fazer Inscrição</span>
                        </button>

                        <button className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-medium transition-colors hover:bg-gray-50 flex items-center justify-center space-x-2">
                          <MapPin className="w-5 h-5" />
                          <span>Como Chegar</span>
                        </button>
                      </div>
                    )}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  Selecione um evento para ver os detalhes
                </p>
              </div>
            )}

            {/* Próximos Eventos */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Próximos Eventos
              </h3>

              <div className="space-y-3">
                {eventos
                  .filter((e) => isEventoProximo(e.data_inicio))
                  .slice(0, 3)
                  .map((evento) => (
                    <div
                      key={evento.id}
                      className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg"
                    >
                      <div className="text-2xl">
                        {getCategoriaInfo(evento.categoria).icon}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-800 text-sm">
                          {evento.titulo}
                        </p>
                        <p className="text-xs text-gray-600">
                          {formatDate(evento.data_inicio)} -{" "}
                          {evento.horario_inicio}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modal de Inscrição */}
        {showModal && eventoSelecionado && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <div className="text-center mb-6">
                <div className="text-4xl mb-2">
                  {getCategoriaInfo(eventoSelecionado.categoria).icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Confirmar Inscrição
                </h3>
                <p className="text-gray-600">{eventoSelecionado.titulo}</p>
              </div>

              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Data:</span>
                  <span className="font-medium">
                    {formatDate(eventoSelecionado.data_inicio)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Horário:</span>
                  <span className="font-medium">
                    {eventoSelecionado.horario_inicio}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Local:</span>
                  <span className="font-medium">{eventoSelecionado.local}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Preço:</span>
                  <span className="font-medium">
                    {eventoSelecionado.preco === 0
                      ? "GRÁTIS"
                      : `R$ ${eventoSelecionado.preco.toFixed(2)}`}
                  </span>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmarInscricao}
                  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-lg font-medium transition-colors"
                >
                  Confirmar Inscrição
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
