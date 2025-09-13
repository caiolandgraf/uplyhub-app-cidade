"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { ArrowLeft, Camera, MapPin, Send, X, AlertCircle } from "lucide-react";
import Link from "next/link";

interface Complaint {
  id: string;
  categoria: string;
  descricao: string;
  endereco: string;
  fotos: string[];
  status: "enviada" | "em_analise" | "resolvida";
  data: string;
}

export default function ReclamacoesPage() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    categoria: "",
    descricao: "",
    endereco: "",
    fotos: [] as string[],
  });

  const categorias = [
    { id: "via_publica", nome: "Via Pública", emoji: "🛣️" },
    { id: "iluminacao", nome: "Iluminação", emoji: "💡" },
    { id: "limpeza", nome: "Limpeza Urbana", emoji: "🗑️" },
    { id: "transporte", nome: "Transporte", emoji: "🚌" },
    { id: "saude", nome: "Saúde", emoji: "🏥" },
    { id: "educacao", nome: "Educação", emoji: "🏫" },
    { id: "meio_ambiente", nome: "Meio Ambiente", emoji: "🌳" },
    { id: "outros", nome: "Outros", emoji: "📝" },
  ];

  // Mock data - reclamações anteriores
  const reclamacoesAnteriores: Complaint[] = [
    {
      id: "1",
      categoria: "Via Pública",
      descricao: "Buraco grande na Rua das Flores, próximo ao número 123",
      endereco: "Rua das Flores, 123 - Centro",
      fotos: [],
      status: "em_analise",
      data: "2024-01-15",
    },
    {
      id: "2",
      categoria: "Iluminação",
      descricao: "Poste queimado há mais de uma semana",
      endereco: "Av. Principal, em frente ao mercado",
      fotos: [],
      status: "resolvida",
      data: "2024-01-10",
    },
  ];

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          setFormData((prev) => ({
            ...prev,
            fotos: [...prev.fotos, result],
          }));
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removePhoto = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      fotos: prev.fotos.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Reclamação enviada:", formData);

    // Simulação de envio
    alert(
      "Reclamação enviada com sucesso! Você receberá atualizações por email."
    );

    // Reset form
    setFormData({
      categoria: "",
      descricao: "",
      endereco: "",
      fotos: [],
    });
    setShowForm(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "enviada":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "em_analise":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "resolvida":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "enviada":
        return "Enviada";
      case "em_analise":
        return "Em Análise";
      case "resolvida":
        return "Resolvida";
      default:
        return "Desconhecido";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userCoins={150} userName="Maria Silva" />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header da página */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Link href="/" className="mr-4">
              <ArrowLeft className="w-6 h-6 text-gray-600 hover:text-gray-800" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-800 flex items-center">
                📝 Central de Reclamações
              </h1>
              <p className="text-gray-600">
                Reporte problemas da cidade e acompanhe o status
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
          >
            <AlertCircle className="w-5 h-5" />
            <span>Nova Reclamação</span>
          </button>
        </div>

        {/* Informações */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-6 h-6 text-blue-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-800">Como funciona</h3>
              <p className="text-blue-700 text-sm">
                Relate problemas na cidade com fotos e localização. Acompanhe o
                status da sua solicitação e receba atualizações por email.
              </p>
            </div>
          </div>
        </div>

        {/* Reclamações Anteriores */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Suas Reclamações
          </h2>

          {reclamacoesAnteriores.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">
                Você ainda não fez nenhuma reclamação.
              </p>
              <p className="text-gray-500 text-sm">
                Clique em &ldquo;Nova Reclamação&rdquo; para começar.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {reclamacoesAnteriores.map((reclamacao) => (
                <div
                  key={reclamacao.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-semibold text-gray-800">
                          {reclamacao.categoria}
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                            reclamacao.status
                          )}`}
                        >
                          {getStatusText(reclamacao.status)}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-2">
                        {reclamacao.descricao}
                      </p>
                      <div className="flex items-center text-gray-500 text-xs space-x-4">
                        <span className="flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {reclamacao.endereco}
                        </span>
                        <span>
                          {new Date(reclamacao.data).toLocaleDateString(
                            "pt-BR"
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal de Nova Reclamação */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-800">
                    Nova Reclamação
                  </h2>
                  <button
                    onClick={() => setShowForm(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Categoria */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Categoria da Reclamação
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {categorias.map((categoria) => (
                        <button
                          key={categoria.id}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({
                              ...prev,
                              categoria: categoria.nome,
                            }))
                          }
                          className={`p-3 rounded-lg border text-center transition-colors ${
                            formData.categoria === categoria.nome
                              ? "bg-blue-50 border-blue-300 text-blue-700"
                              : "bg-gray-50 border-gray-200 hover:bg-gray-100"
                          }`}
                        >
                          <span className="text-2xl block mb-1">
                            {categoria.emoji}
                          </span>
                          <span className="text-xs font-medium text-gray-700">
                            {categoria.nome}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Descrição */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Descreva o problema
                    </label>
                    <textarea
                      value={formData.descricao}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          descricao: e.target.value,
                        }))
                      }
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Descreva detalhadamente o problema encontrado..."
                      required
                    />
                  </div>

                  {/* Endereço */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Localização do problema
                    </label>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={formData.endereco}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            endereco: e.target.value,
                          }))
                        }
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Digite o endereço ou referência..."
                        required
                      />
                      <button
                        type="button"
                        className="px-4 py-3 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                        title="Usar localização atual"
                      >
                        <MapPin className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Upload de Fotos */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Fotos do problema (opcional)
                    </label>

                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                        id="photo-upload"
                      />

                      <label
                        htmlFor="photo-upload"
                        className="cursor-pointer block text-center"
                      >
                        <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 font-medium mb-1">
                          Clique para adicionar fotos
                        </p>
                        <p className="text-gray-500 text-sm">
                          PNG, JPG até 5MB cada
                        </p>
                      </label>
                    </div>

                    {/* Preview das fotos */}
                    {formData.fotos.length > 0 && (
                      <div className="mt-4 grid grid-cols-3 gap-3">
                        {formData.fotos.map((foto, index) => (
                          <div key={index} className="relative">
                            <img
                              src={foto}
                              alt={`Foto ${index + 1}`}
                              className="w-full h-24 object-cover rounded-lg"
                            />
                            <button
                              type="button"
                              onClick={() => removePhoto(index)}
                              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Botões */}
                  <div className="flex space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={
                        !formData.categoria ||
                        !formData.descricao ||
                        !formData.endereco
                      }
                      className="flex-1 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                    >
                      <Send className="w-5 h-5" />
                      <span>Enviar Reclamação</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
