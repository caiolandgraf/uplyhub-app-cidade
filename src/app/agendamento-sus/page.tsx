"use client";

import Header from "@/components/Header";
import {
  ArrowLeft,
  Calendar,
  FileText,
  User,
  Heart,
  Activity,
  Pill,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function AgendamentoSUSPage() {
  const [activeTab, setActiveTab] = useState<"agendamento" | "prontuario">(
    "agendamento"
  );
  const [formData, setFormData] = useState({
    nome: "",
    cpf: "",
    telefone: "",
    especialidade: "",
    data: "",
    horario: "",
    unidade: "",
    sintomas: "",
  });

  const especialidades = [
    "Clínico Geral",
    "Cardiologia",
    "Pediatria",
    "Ginecologia",
    "Ortopedia",
    "Dermatologia",
    "Oftalmologia",
    "Psicologia",
  ];

  const unidades = [
    "UBS Centro - Rua Principal, 100",
    "UBS Vila Nova - Av. Brasil, 500",
    "UBS Jardim - Rua das Flores, 300",
    "Hospital Municipal - Rua da Saúde, 50",
  ];

  const horariosDisponiveis = [
    "08:00",
    "08:30",
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      "Agendamento solicitado! Em breve você receberá a confirmação via SMS."
    );
  };

  // Dados do prontuário médico (mock data)
  const prontuarioData = {
    paciente: {
      nome: "Maria Silva Santos",
      cpf: "123.456.789-00",
      cartaoSus: "123 4567 8901 2345",
      nascimento: "15/03/1985",
      telefone: "(11) 99999-9999",
      endereco: "Rua das Flores, 123 - Centro",
      tipoSanguineo: "O+",
      alergias: ["Penicilina", "Dipirona"],
    },
    consultasRecentes: [
      {
        id: "1",
        data: "15/08/2025",
        especialidade: "Cardiologia",
        medico: "Dr. João Santos",
        unidade: "UBS Centro",
        diagnostico: "Hipertensão arterial leve",
        prescricoes: ["Losartana 50mg - 1x ao dia", "Dieta hipossódica"],
        observacoes:
          "Paciente relatou dores no peito. PA: 140x90. Solicitados exames complementares.",
      },
      {
        id: "2",
        data: "20/07/2025",
        especialidade: "Clínico Geral",
        medico: "Dra. Ana Costa",
        unidade: "UBS Vila Nova",
        diagnostico: "Gripe comum",
        prescricoes: ["Paracetamol 500mg - 6/6h", "Repouso por 3 dias"],
        observacoes: "Sintomas gripais há 3 dias. Sem complicações.",
      },
    ],
    exames: [
      {
        id: "1",
        data: "18/08/2025",
        tipo: "Hemograma Completo",
        resultado: "Normal",
        medico: "Dr. João Santos",
        arquivo: "hemograma_18082025.pdf",
      },
      {
        id: "2",
        data: "18/08/2025",
        tipo: "ECG",
        resultado: "Ritmo sinusal normal",
        medico: "Dr. João Santos",
        arquivo: "ecg_18082025.pdf",
      },
    ],
    medicamentosAtuais: [
      {
        nome: "Losartana 50mg",
        dosagem: "1 comprimido ao dia",
        inicio: "16/08/2025",
        medico: "Dr. João Santos",
      },
    ],
    vacinacao: [
      {
        vacina: "COVID-19 (Pfizer)",
        data: "10/05/2025",
        dose: "1ª dose de reforço",
        lote: "FD8077",
      },
      {
        vacina: "Influenza",
        data: "15/04/2025",
        dose: "Dose anual",
        lote: "INFL2025",
      },
    ],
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
                🏥 Sistema SUS
              </h1>
              <p className="text-gray-600">
                Agendamento e prontuário médico online
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-1">
            <div className="flex space-x-1">
              <button
                onClick={() => setActiveTab("agendamento")}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
                  activeTab === "agendamento"
                    ? "bg-red-500 text-white"
                    : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                <Calendar className="w-5 h-5" />
                <span>Agendamento</span>
              </button>
              <button
                onClick={() => setActiveTab("prontuario")}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
                  activeTab === "prontuario"
                    ? "bg-red-500 text-white"
                    : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                <FileText className="w-5 h-5" />
                <span>Prontuário</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {activeTab === "agendamento" ? (
            <>
              {/* Formulário de Agendamento */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4">
                    Dados para Agendamento
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nome Completo *
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          value={formData.nome}
                          onChange={(e) =>
                            setFormData({ ...formData, nome: e.target.value })
                          }
                          placeholder="Seu nome completo"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          CPF *
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          value={formData.cpf}
                          onChange={(e) =>
                            setFormData({ ...formData, cpf: e.target.value })
                          }
                          placeholder="000.000.000-00"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Telefone *
                      </label>
                      <input
                        type="tel"
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        value={formData.telefone}
                        onChange={(e) =>
                          setFormData({ ...formData, telefone: e.target.value })
                        }
                        placeholder="(00) 00000-0000"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Especialidade *
                      </label>
                      <select
                        required
                        className="w-full px-3 py-2 border border-gray-300 text-gray-700 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        value={formData.especialidade}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            especialidade: e.target.value,
                          })
                        }
                      >
                        <option value="">Selecione uma especialidade</option>
                        {especialidades.map((esp) => (
                          <option key={esp} value={esp}>
                            {esp}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Unidade de Saúde *
                      </label>
                      <select
                        required
                        className="w-full px-3 py-2 border border-gray-300 text-gray-700 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        value={formData.unidade}
                        onChange={(e) =>
                          setFormData({ ...formData, unidade: e.target.value })
                        }
                      >
                        <option value="">Selecione uma unidade</option>
                        {unidades.map((unidade) => (
                          <option key={unidade} value={unidade}>
                            {unidade}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Data Preferida *
                        </label>
                        <input
                          type="date"
                          required
                          min={new Date().toISOString().split("T")[0]}
                          className="w-full px-3 py-2 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          value={formData.data}
                          onChange={(e) =>
                            setFormData({ ...formData, data: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Horário Preferido *
                        </label>
                        <select
                          required
                          className="w-full px-3 py-2 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          value={formData.horario}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              horario: e.target.value,
                            })
                          }
                        >
                          <option value="">Selecione um horário</option>
                          {horariosDisponiveis.map((horario) => (
                            <option key={horario} value={horario}>
                              {horario}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Sintomas ou Motivo da Consulta
                      </label>
                      <textarea
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent h-20"
                        value={formData.sintomas}
                        onChange={(e) =>
                          setFormData({ ...formData, sintomas: e.target.value })
                        }
                        placeholder="Descreva brevemente os sintomas ou motivo da consulta"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-red-500 hover:bg-red-600 text-white py-3 px-4 rounded-lg font-medium transition-colors"
                    >
                      Solicitar Agendamento
                    </button>
                  </form>
                </div>
              </div>

              {/* Informações Adicionais */}
              <div className="space-y-6">
                {/* Próximas Consultas */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Próximas Consultas
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                      <Calendar className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-gray-800">Cardiologia</p>
                        <p className="text-sm text-gray-600">
                          15/10/2025 - 14:30
                        </p>
                        <p className="text-sm text-gray-600">UBS Centro</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dicas Importantes */}
                <div className="bg-yellow-50 rounded-xl border border-yellow-200 p-6">
                  <h3 className="text-lg font-semibold text-yellow-800 mb-3">
                    📋 Documentos Necessários
                  </h3>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• Cartão SUS</li>
                    <li>• RG ou CPF</li>
                    <li>• Comprovante de residência</li>
                    <li>• Cartão de vacinas (se menor)</li>
                  </ul>
                </div>

                {/* Contatos Úteis */}
                <div className="bg-green-50 rounded-xl border border-green-200 p-6">
                  <h3 className="text-lg font-semibold text-green-800 mb-3">
                    📞 Contatos Úteis
                  </h3>
                  <div className="space-y-2 text-sm text-green-700">
                    <p>
                      <strong>Agendamento:</strong> 156
                    </p>
                    <p>
                      <strong>Emergência:</strong> 192 (SAMU)
                    </p>
                    <p>
                      <strong>Ouvidoria SUS:</strong> 136
                    </p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* Seção do Prontuário */
            <div className="lg:col-span-3">
              <div className="space-y-6">
                {/* Dados do Paciente */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <User className="w-6 h-6 text-blue-600" />
                    <h2 className="text-lg font-semibold text-gray-800">
                      Dados do Paciente
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Nome Completo</p>
                      <p className="font-medium text-gray-800">
                        {prontuarioData.paciente.nome}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">CPF</p>
                      <p className="font-medium text-gray-800">
                        {prontuarioData.paciente.cpf}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Cartão SUS</p>
                      <p className="font-medium text-gray-800">
                        {prontuarioData.paciente.cartaoSus}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">
                        Data de Nascimento
                      </p>
                      <p className="font-medium text-gray-800">
                        {prontuarioData.paciente.nascimento}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Telefone</p>
                      <p className="font-medium text-gray-800">
                        {prontuarioData.paciente.telefone}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Tipo Sanguíneo</p>
                      <p className="font-medium text-gray-800">
                        {prontuarioData.paciente.tipoSanguineo}
                      </p>
                    </div>
                    <div className="md:col-span-2 lg:col-span-3">
                      <p className="text-sm text-gray-500">Endereço</p>
                      <p className="font-medium text-gray-800">
                        {prontuarioData.paciente.endereco}
                      </p>
                    </div>
                    <div className="md:col-span-2 lg:col-span-3">
                      <p className="text-sm text-gray-500">Alergias</p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {prontuarioData.paciente.alergias.map(
                          (alergia, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full"
                            >
                              {alergia}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Grid de duas colunas para consultas e exames */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Consultas Recentes */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <Heart className="w-6 h-6 text-red-600" />
                      <h3 className="text-lg font-semibold text-gray-800">
                        Consultas Recentes
                      </h3>
                    </div>

                    <div className="space-y-4">
                      {prontuarioData.consultasRecentes.map((consulta) => (
                        <div
                          key={consulta.id}
                          className="border border-gray-200 rounded-lg p-4"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="font-medium text-gray-800">
                                {consulta.especialidade}
                              </p>
                              <p className="text-sm text-gray-600">
                                {consulta.data}
                              </p>
                            </div>
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                              {consulta.unidade}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">
                            <strong>Médico:</strong> {consulta.medico}
                          </p>
                          <p className="text-sm text-gray-600 mb-2">
                            <strong>Diagnóstico:</strong> {consulta.diagnostico}
                          </p>
                          <div className="mb-2">
                            <p className="text-sm font-medium text-gray-700">
                              Prescrições:
                            </p>
                            <ul className="text-xs text-gray-600 ml-2">
                              {consulta.prescricoes.map((prescricao, index) => (
                                <li key={index}>• {prescricao}</li>
                              ))}
                            </ul>
                          </div>
                          <p className="text-xs text-gray-500">
                            <strong>Observações:</strong> {consulta.observacoes}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Exames */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <Activity className="w-6 h-6 text-green-600" />
                      <h3 className="text-lg font-semibold text-gray-800">
                        Exames
                      </h3>
                    </div>

                    <div className="space-y-4">
                      {prontuarioData.exames.map((exame) => (
                        <div
                          key={exame.id}
                          className="border border-gray-200 rounded-lg p-4"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="font-medium text-gray-800">
                                {exame.tipo}
                              </p>
                              <p className="text-sm text-gray-600">
                                {exame.data}
                              </p>
                            </div>
                            <span
                              className={`px-2 py-1 text-xs rounded-full ${
                                exame.resultado === "Normal"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-yellow-100 text-yellow-800"
                              }`}
                            >
                              {exame.resultado}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">
                            <strong>Médico:</strong> {exame.medico}
                          </p>
                          <button className="text-xs text-blue-600 hover:text-blue-800">
                            📄 Ver arquivo: {exame.arquivo}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Grid de duas colunas para medicamentos e vacinas */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Medicamentos Atuais */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <Pill className="w-6 h-6 text-purple-600" />
                      <h3 className="text-lg font-semibold text-gray-800">
                        Medicamentos Atuais
                      </h3>
                    </div>

                    <div className="space-y-3">
                      {prontuarioData.medicamentosAtuais.map(
                        (medicamento, index) => (
                          <div
                            key={index}
                            className="border border-gray-200 rounded-lg p-4"
                          >
                            <p className="font-medium text-gray-800 mb-1">
                              {medicamento.nome}
                            </p>
                            <p className="text-sm text-gray-600 mb-1">
                              {medicamento.dosagem}
                            </p>
                            <div className="flex justify-between text-xs text-gray-500">
                              <span>Início: {medicamento.inicio}</span>
                              <span>{medicamento.medico}</span>
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Cartão de Vacinação */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <AlertCircle className="w-6 h-6 text-indigo-600" />
                      <h3 className="text-lg font-semibold text-gray-800">
                        Cartão de Vacinação
                      </h3>
                    </div>

                    <div className="space-y-3">
                      {prontuarioData.vacinacao.map((vacina, index) => (
                        <div
                          key={index}
                          className="border border-gray-200 rounded-lg p-4"
                        >
                          <div className="flex justify-between items-start mb-1">
                            <p className="font-medium text-gray-800">
                              {vacina.vacina}
                            </p>
                            <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                              Aplicada
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">
                            {vacina.dose}
                          </p>
                          <div className="flex justify-between text-xs text-gray-500">
                            <span>Data: {vacina.data}</span>
                            <span>Lote: {vacina.lote}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
