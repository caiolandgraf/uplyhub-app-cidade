"use client";

import { useState } from "react";
import Header from "@/components/Header";
import {
  ArrowLeft,
  Search,
  ShoppingBag,
  Gift,
  Star,
  Clock,
  MapPin,
} from "lucide-react";
import Link from "next/link";

interface Cupom {
  id: string;
  empresa: string;
  desconto: string;
  descricao: string;
  pontos: number;
  categoria: string;
  validade: string;
  endereco: string;
  rating: number;
  destaque?: boolean;
  imagem?: string;
}

export default function CuponsPage() {
  const [userCoins, setUserCoins] = useState(150);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("todos");
  const [showResgatados, setShowResgatados] = useState(false);
  const [cuponsResgatados, setCuponsResgatados] = useState<string[]>([]);

  const categorias = [
    { id: "todos", nome: "Todos", icon: "🏪" },
    { id: "alimentacao", nome: "Alimentação", icon: "🍕" },
    { id: "saude", nome: "Saúde", icon: "💊" },
    { id: "varejo", nome: "Varejo", icon: "🛒" },
    { id: "entretenimento", nome: "Entretenimento", icon: "🎬" },
    { id: "servicos", nome: "Serviços", icon: "🔧" },
    { id: "beleza", nome: "Beleza", icon: "💅" },
  ];

  const cupons: Cupom[] = [
    {
      id: "1",
      empresa: "Pizza Express",
      desconto: "20%",
      descricao: "20% de desconto em pizzas grandes e família",
      pontos: 50,
      categoria: "alimentacao",
      validade: "2024-02-15",
      endereco: "Rua das Flores, 123 - Centro",
      rating: 4.5,
      destaque: true,
    },
    {
      id: "2",
      empresa: "Farmácia Central",
      desconto: "15%",
      descricao: "15% de desconto em medicamentos sem receita",
      pontos: 30,
      categoria: "saude",
      validade: "2024-02-20",
      endereco: "Av. Principal, 456 - Centro",
      rating: 4.8,
    },
    {
      id: "3",
      empresa: "Loja do João",
      desconto: "R$ 10",
      descricao: "R$ 10 de desconto em compras acima de R$ 50",
      pontos: 25,
      categoria: "varejo",
      validade: "2024-02-28",
      endereco: "Rua Comercial, 789 - Centro",
      rating: 4.2,
    },
    {
      id: "4",
      empresa: "Cinema Popular",
      desconto: "50%",
      descricao: "50% de desconto no ingresso de segunda a quinta",
      pontos: 80,
      categoria: "entretenimento",
      validade: "2024-02-10",
      endereco: "Shopping Center, Loja 12",
      rating: 4.6,
      destaque: true,
    },
    {
      id: "5",
      empresa: "Salão Beleza Pura",
      desconto: "30%",
      descricao: "30% de desconto em cortes e escova",
      pontos: 60,
      categoria: "beleza",
      validade: "2024-03-01",
      endereco: "Rua da Moda, 321 - Centro",
      rating: 4.7,
    },
    {
      id: "6",
      empresa: "Auto Mecânica Silva",
      desconto: "R$ 25",
      descricao: "R$ 25 de desconto na troca de óleo",
      pontos: 40,
      categoria: "servicos",
      validade: "2024-02-25",
      endereco: "Av. Industrial, 654 - Zona Sul",
      rating: 4.3,
    },
  ];

  const cuponsResgatadosData = cuponsResgatados
    .map((id) => cupons.find((cupom) => cupom.id === id))
    .filter(Boolean) as Cupom[];

  const cuponsFiltrados = cupons.filter((cupom) => {
    const matchesSearch =
      cupom.empresa.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cupom.descricao.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "todos" || cupom.categoria === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleResgatar = (cupomId: string, pontos: number) => {
    if (userCoins >= pontos) {
      setUserCoins((prev) => prev - pontos);
      setCuponsResgatados((prev) => [...prev, cupomId]);

      // Simular notificação
      alert("Cupom resgatado com sucesso! Verifique seus cupons ativos.");
    } else {
      alert("Moedas insuficientes para resgatar este cupom.");
    }
  };

  const CupomCard = ({
    cupom,
    isResgatado = false,
  }: {
    cupom: Cupom;
    isResgatado?: boolean;
  }) => (
    <div
      className={`bg-white rounded-xl shadow-sm border hover:shadow-md transition-all duration-200 overflow-hidden ${
        cupom.destaque ? "ring-2 ring-yellow-400" : "border-gray-100"
      }`}
    >
      {cupom.destaque && (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs font-medium py-1 px-3 flex items-center">
          <Star className="w-3 h-3 mr-1" />
          Oferta Especial
        </div>
      )}

      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-gray-800 mb-1">
              {cupom.empresa}
            </h3>
            <div className="flex items-center space-x-2 mb-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(cupom.rating)
                        ? "text-yellow-400 fill-current"
                        : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="text-sm text-gray-600 ml-1">
                  ({cupom.rating})
                </span>
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-3">{cupom.descricao}</p>

            <div className="flex items-center text-gray-500 text-xs mb-2">
              <MapPin className="w-3 h-3 mr-1" />
              {cupom.endereco}
            </div>

            <div className="flex items-center text-gray-500 text-xs">
              <Clock className="w-3 h-3 mr-1" />
              Válido até {new Date(cupom.validade).toLocaleDateString("pt-BR")}
            </div>
          </div>

          <div className="text-right ml-4">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {cupom.desconto}
            </div>
            <div className="text-xs text-gray-500">desconto</div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center text-blue-600 font-medium">
            <Gift className="w-4 h-4 mr-1" />
            {cupom.pontos} moedas
          </div>

          {!isResgatado ? (
            <button
              onClick={() => handleResgatar(cupom.id, cupom.pontos)}
              disabled={userCoins < cupom.pontos}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                userCoins >= cupom.pontos
                  ? "bg-blue-500 hover:bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-500 cursor-not-allowed"
              }`}
            >
              Resgatar
            </button>
          ) : (
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                Ativo
              </span>
              <button className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors text-sm">
                Usar Agora
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userCoins={userCoins} userName="Maria Silva" />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Link href="/" className="mr-4">
              <ArrowLeft className="w-6 h-6 text-gray-600 hover:text-gray-800" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-800 flex items-center">
                🎁 Loja de Cupons
              </h1>
              <p className="text-gray-600">
                Troque suas moedas por cupons de desconto
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowResgatados(false)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  !showResgatados
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                Disponíveis
              </button>
              <button
                onClick={() => setShowResgatados(true)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors relative ${
                  showResgatados
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                Meus Cupons
                {cuponsResgatados.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cuponsResgatados.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {!showResgatados ? (
          <>
            {/* Filtros e Busca */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
              <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4">
                {/* Busca */}
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Buscar por empresa ou oferta..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Filtro por categoria */}
                <div className="lg:w-64">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {categorias.map((categoria) => (
                      <option key={categoria.id} value={categoria.id}>
                        {categoria.icon} {categoria.nome}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Grid de Cupons */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {cuponsFiltrados.map((cupom) => (
                <CupomCard key={cupom.id} cupom={cupom} />
              ))}
            </div>

            {cuponsFiltrados.length === 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">
                  Nenhum cupom encontrado
                </h3>
                <p className="text-gray-500">
                  Tente ajustar os filtros ou termo de busca
                </p>
              </div>
            )}
          </>
        ) : (
          <>
            {/* Cupons Resgatados */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Seus Cupons Ativos ({cuponsResgatados.length})
              </h2>

              {cuponsResgatadosData.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                  <Gift className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">
                    Nenhum cupom resgatado
                  </h3>
                  <p className="text-gray-500 mb-4">
                    Você ainda não resgatou nenhum cupom
                  </p>
                  <button
                    onClick={() => setShowResgatados(false)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                  >
                    Explorar Cupons
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {cuponsResgatadosData.map((cupom) => (
                    <CupomCard
                      key={cupom.id}
                      cupom={cupom}
                      isResgatado={true}
                    />
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
