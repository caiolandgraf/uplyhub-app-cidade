"use client";

import Header from "@/components/Header";
import ProgressBar from "@/components/ProgressBar";
import ServiceCard from "@/components/ServiceCard";
import Link from "next/link";
import {
  Phone,
  Heart,
  Calendar,
  AlertTriangle,
  TicketIcon,
  Car,
  TreePine,
  Trophy,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header userCoins={150} userName="Maria Silva" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Progress Section */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4 px-2">
            Suas Metas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ProgressBar current={3} target={10} type="health" />
            <ProgressBar current={2} target={5} type="tree" />
          </div>
        </section>

        {/* Services Grid */}
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-4 px-2">
            Serviços da Cidade
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {/* Utility Services */}
            <Link href="/copel">
              <ServiceCard
                title="Copel"
                icon="⚡"
                description="Serviços de energia elétrica"
                color="yellow"
              />
            </Link>
            <Link href="/sanepar">
              <ServiceCard
                title="Sanepar"
                icon="💧"
                description="Água e saneamento"
                color="blue"
              />
            </Link>

            {/* Health Services */}
            <Link href="/agendamento-sus">
              <ServiceCard
                title="Agendamento SUS"
                icon={<Heart className="w-8 h-8" />}
                description="Consultas e exames"
                color="red"
              />
            </Link>

            {/* Emergency Services */}
            <Link href="/emergencias">
              <ServiceCard
                title="Emergências"
                icon={<Phone className="w-8 h-8" />}
                description="Contatos importantes"
                color="red"
              />
            </Link>

            {/* Report Issues */}
            <Link href="/reclamacoes">
              <ServiceCard
                title="Denúncias"
                icon={<AlertTriangle className="w-8 h-8" />}
                description="Reporte problemas da cidade"
                color="orange"
              />
            </Link>

            {/* Coupons */}
            <Link href="/cupons">
              <ServiceCard
                title="Cupons"
                icon={<TicketIcon className="w-8 h-8" />}
                description="Descontos exclusivos"
                color="purple"
              />
            </Link>

            {/* Parking */}
            <Link href="/vagas">
              <ServiceCard
                title="Vagas de Estacionamento"
                icon={<Car className="w-8 h-8" />}
                description="Encontre vagas próximas"
                color="blue"
              />
            </Link>

            {/* Transport */}
            <Link href="/transporte">
              <ServiceCard
                title="Transporte"
                icon="🚌"
                description="Horários e rotas"
                color="green"
              />
            </Link>

            {/* Events */}
            <Link href="/eventos">
              <ServiceCard
                title="Eventos"
                icon={<Calendar className="w-8 h-8" />}
                description="Agenda da cidade"
                color="blue"
              />
            </Link>

            {/* Health Challenges */}
            <Link href="/desafios">
              <ServiceCard
                title="Desafios de Saúde"
                icon={<Trophy className="w-8 h-8" />}
                description="Ganhe moedas se exercitando"
                color="red"
              />
            </Link>

            {/* Tree Planting */}
            <Link href="/arvores">
              <ServiceCard
                title="Plantio de Árvores"
                icon={<TreePine className="w-8 h-8" />}
                description="Plante e acompanhe árvores"
                color="green"
              />
            </Link>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="mt-8 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Resumo da Semana
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">3</div>
              <div className="text-sm text-blue-700">Exercícios</div>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">2</div>
              <div className="text-sm text-green-700">Árvores</div>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">5</div>
              <div className="text-sm text-purple-700">Cupons Usados</div>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">150</div>
              <div className="text-sm text-orange-700">Moedas</div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
