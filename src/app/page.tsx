'use client'

import { useState } from 'react'
import { Menu, X, Award, TrendingUp, Activity, Heart, Users, Calendar, ChevronDown, MapPin, Phone, Mail, Instagram, Clock } from 'lucide-react'
import Image from 'next/image'

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const faqs = [
    {
      question: "Atende plano de saúde?",
      answer: "Devido ao tempo dedicado e ao suporte personalizado oferecido aos meus pacientes, não realizo atendimentos por meio de convênios. No entanto, todas as consultas incluem a emissão de nota fiscal, possibilitando que você solicite o reembolso diretamente ao seu plano de saúde, conforme as condições estabelecidas pela sua operadora."
    },
    {
      question: "Qual a duração da consulta?",
      answer: "As consultas duram entre 90 e 120 minutos, garantindo tempo suficiente para uma avaliação completa, definição de estratégias e esclarecimento de dúvidas."
    },
    {
      question: "Qual o intervalo entre consultas?",
      answer: "Os intervalos entre os atendimentos do nosso acompanhamento são individuais, conforme cada objetivo, normalmente acontecem a cada 45/60 dias."
    },
    {
      question: "Posso tirar dúvidas fora da consulta?",
      answer: "Sim. Suporte semanal via canal exclusivo."
    },
    {
      question: "Com que frequência devo atualizar fotos e medidas?",
      answer: "No acompanhamento online suas medidas e fotos devem ser atualizadas a cada 45 dias, para que possamos acompanhar a evolução do seu progresso e fazer os ajustes necessários no seu plano alimentar e de acompanhamento."
    },
    {
      question: "Posso parcelar a consulta?",
      answer: "Sim, no cartão de crédito em até 5x (dependendo do pacote)."
    },
    {
      question: "Formas de pagamento?",
      answer: "Pix, cartão de crédito e transferência bancária."
    }
  ]

  const certifications = [
    { title: "5000+ pessoas transformadas", icon: Award },
    { title: "Especialização em Nutrição Esportiva", icon: TrendingUp },
    { title: "Atualizações constantes em Nutrição Clínica", icon: Activity },
    { title: "Protocolos baseados em evidência científica", icon: Heart }
  ]

  const specialties = [
    { title: "Emagrecimento estratégico", icon: TrendingUp },
    { title: "Ganho de massa muscular (hipertrofia)", icon: Activity },
    { title: "Nutrição esportiva", icon: Award },
    { title: "Nutrição clínica", icon: Heart },
    { title: "Reeducação alimentar", icon: Users },
    { title: "Ajustes semanais estruturados", icon: Calendar }
  ]

  const results = [
    {
      title: "Mudança completa na composição corporal",
      image: "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/07f67c74-deb2-41d2-9ea7-f60a385b060f.jpg"
    },
    {
      title: "Recomposição corporal impressionante",
      image: "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/5f2f5f9b-fff2-4da9-800e-5ce51c9f767b.jpg"
    },
    {
      title: "Ganho de massa + redução de gordura",
      image: "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/18d0e5fa-6112-4f8a-b556-7332eb2eaf1b.jpg"
    },
    {
      title: "Transformação corporal definida",
      image: "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/ba421e81-d95e-4306-8f17-8118ed48e776.jpg"
    }
  ]

  const testimonials = [
    "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/77489d09-79e9-4bae-b121-bcc618bfe3d9.png",
    "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/f4a91e88-4f3c-4cda-b94c-d2be083a8ee8.png",
    "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/767c1410-dab6-4ab8-945f-145c85596c9c.png",
    "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/97e886a5-78fc-46ef-90fa-4f1496c01612.png",
    "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/3a06d75a-dd98-4794-a44a-f624e2437b42.png",
    "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/9a8027f3-0243-4568-bfe8-7d3db9a5015e.png",
    "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/3afaa42f-eb54-46a6-952b-1a02821637ed.png",
    "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/1f51f86c-d815-47e4-8a9e-d596e8182c00.png",
    "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/3d3df234-e612-48bd-8aad-442e994718b4.png",
    "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/ae07a516-66cc-4d93-a95e-ebff008e0858.png",
    "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/71083016-7202-444d-a429-4038383f1672.png"
  ]

  const mealPlans = [
    "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/c0b3a1f3-c4ef-4449-ad33-d4ea42490d1e.png",
    "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/968762b7-c9a7-490e-bd07-2632fb8c84b2.png",
    "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/2f1b7440-0ebf-476b-8880-07b22369973e.png",
    "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/8a5b738a-6da1-40e7-b2bd-8dd4793099ef.png",
    "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/791f5539-22f0-4c58-84b5-60ac22742aeb.png"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header / Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center">
              <Image 
                src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/b682c64d-8e91-472b-9a7a-b213f0cdb125.jpg" 
                alt="Logo Luiz Oshiro" 
                width={96}
                height={48}
                priority
                className="h-12 w-auto"
              />
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#sobre" className="text-gray-700 hover:text-emerald-600 transition-colors duration-300">Sobre</a>
              <a href="#especialidades" className="text-gray-700 hover:text-emerald-600 transition-colors duration-300">Especialidades</a>
              <a href="#resultados" className="text-gray-700 hover:text-emerald-600 transition-colors duration-300">Resultados</a>
              <a href="#depoimentos" className="text-gray-700 hover:text-emerald-600 transition-colors duration-300">Depoimentos</a>
              <a href="#contato" className="text-gray-700 hover:text-emerald-600 transition-colors duration-300">Contato</a>
              <a 
                href="https://wa.me/5561992404230" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                Agendar Consulta
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100">
              <div className="flex flex-col gap-4">
                <a href="#sobre" className="text-gray-700 hover:text-emerald-600 transition-colors py-2">Sobre</a>
                <a href="#especialidades" className="text-gray-700 hover:text-emerald-600 transition-colors py-2">Especialidades</a>
                <a href="#resultados" className="text-gray-700 hover:text-emerald-600 transition-colors py-2">Resultados</a>
                <a href="#depoimentos" className="text-gray-700 hover:text-emerald-600 transition-colors py-2">Depoimentos</a>
                <a href="#contato" className="text-gray-700 hover:text-emerald-600 transition-colors py-2">Contato</a>
                <a 
                  href="https://wa.me/5561992404230" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-full text-center hover:shadow-lg transition-all duration-300"
                >
                  Agendar Consulta
                </a>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-50 via-teal-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block">
                <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full">
                  Assessoria e Suporte Nutricional
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Emagreça até 10kg sem passar fome e comendo o que você gosta.{' '}
                <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Acompanhamento semanal com check-ins e ajustes precisos para garantir sua evolução.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://wa.me/5561992404230" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 text-center"
                >
                  Agendar Consulta
                </a>
                <a 
                  href="#sobre"
                  className="border-2 border-emerald-600 text-emerald-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-emerald-50 transition-all duration-300 text-center"
                >
                  Saiba Mais
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-3xl blur-3xl opacity-20"></div>
              <Image 
                src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/dba61fd3-3791-41d2-8a70-13099fc83287.jpg"
                alt="Nutricionista Luiz Oshiro"
                width={600}
                height={800}
                priority
                quality={85}
                className="relative rounded-3xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Mim Section */}
      <section id="sobre" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 md:order-1">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-3xl blur-3xl opacity-20"></div>
              <Image 
                src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/1ec074d2-2b0c-49ea-bcb1-8c0a6f8cced3.jpg"
                alt="Luiz Oshiro com paciente"
                width={600}
                height={800}
                loading="lazy"
                quality={80}
                className="relative rounded-3xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
            <div className="space-y-6 order-1 md:order-2">
              <div className="inline-block">
                <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full">
                  Sobre Mim
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                Transformando vidas através da nutrição
              </h2>
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>
                  Sou nutricionista esportivo e clínico <span className="font-semibold text-emerald-600">(CRN: 1/14729 – DF)</span>, especializado em emagrecimento, ganho de massa e recuperação da autoestima através da nutrição prática, estratégica e baseada em evidência científica.
                </p>
                <p>
                  Meu acompanhamento inclui check-ins semanais, ajustes contínuos e um plano totalmente personalizado para garantir evolução real, sustentável e adaptada à sua rotina.
                </p>
              </div>
              <a 
                href="https://wa.me/5561992404230" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                Começar Agora
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Certificações Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full">
              Qualificações
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-6">
              Certificações e Formação
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => {
              const Icon = cert.icon
              return (
                <div 
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-100"
                >
                  <div className="w-14 h-14 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 leading-tight">
                    {cert.title}
                  </h3>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Especialidades Section */}
      <section id="especialidades" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full">
              Áreas de Atuação
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-6">
              Especialidades
            </h2>
            <p className="text-xl text-gray-600 mt-4 max-w-3xl mx-auto">
              Atendimento personalizado para diferentes objetivos e necessidades
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {specialties.map((specialty, index) => {
              const Icon = specialty.icon
              return (
                <div 
                  key={index}
                  className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-100 group"
                >
                  <div className="w-14 h-14 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {specialty.title}
                  </h3>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Vídeo 1 - Como Funciona */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full">
              Metodologia
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-6">
              Como funciona meu acompanhamento?
            </h2>
            <p className="text-xl text-gray-600 mt-4">
              Veja como conduzo a evolução semanal dos meus pacientes.
            </p>
          </div>
          <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[9/16] max-w-md mx-auto">
            <iframe
              src="https://www.youtube.com/embed/B8k1c9YKaM4"
              title="Como funciona o acompanhamento"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="absolute inset-0 w-full h-full"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Vídeo 2 - Rotina */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full">
              Avaliação presencial
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-6">
              Um pouco da rotina dos pacientes
            </h2>
            <p className="text-xl text-gray-600 mt-4">
              Transformações reais acontecendo diariamente.
            </p>
          </div>
          <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[9/16] max-w-md mx-auto">
            <iframe
              src="https://www.youtube.com/embed/vRA4QBgvgZs"
              title="Rotina dos pacientes"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="absolute inset-0 w-full h-full"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Resultados Section */}
      <section id="resultados" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full">
              Transformações
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-6">
              Resultados dos Pacientes
            </h2>
            <p className="text-xl text-gray-600 mt-4">
              Antes e depois de quem confiou no processo
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {results.map((result, index) => (
              <div 
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <Image 
                  src={result.image}
                  alt={result.title}
                  width={400}
                  height={600}
                  loading="lazy"
                  quality={75}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-white font-semibold text-lg">
                      {result.title}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos Section */}
      <section id="depoimentos" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full">
              Avaliações
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-6">
              Depoimentos de Pacientes
            </h2>
            <p className="text-xl text-gray-600 mt-4">
              Feedbacks reais de quem já passou pelo acompanhamento.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 flex-shrink-0"
              >
                <Image 
                  src={testimonial}
                  alt={`Depoimento ${index + 1}`}
                  width={400}
                  height={600}
                  loading="lazy"
                  quality={70}
                  className="w-full h-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planos Alimentares Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full">
              Na Prática
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-6">
              Pacientes seguindo o plano alimentar
            </h2>
            <p className="text-xl text-gray-600 mt-4">
              Resultados acontecem quando a rotina muda — e aqui está a prova real.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mealPlans.map((plan, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:scale-105"
              >
                <Image 
                  src={plan}
                  alt={`Plano alimentar ${index + 1}`}
                  width={400}
                  height={600}
                  loading="lazy"
                  quality={70}
                  className="w-full h-auto object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full">
              Tire suas dúvidas
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-6">
              Perguntas Frequentes
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown 
                    className={`w-6 h-6 text-emerald-600 flex-shrink-0 transition-transform duration-300 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Localização Section */}
      <section id="contato" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full">
              Localização
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-6">
              Onde nos encontrar
            </h2>
          </div>
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.7846576107967!2d-47.90105642491286!3d-15.821934123742843!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935a2f65c3eaf3ab%3A0x71bbaf1ab2d3d0f8!2sCentro%20M%C3%A9dico%20Julio%20Adnet!5e0!3m2!1spt-BR!2sbr!4v1732442739000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="450" 
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            ></iframe>
            <div className="p-8 bg-gradient-to-r from-emerald-50 to-teal-50">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Endereço do Consultório</h3>
                  <p className="text-gray-600 leading-relaxed">
                    SEPS Q 709/909 – Centro Médico Julio Adnet, Bloco B – Sala 122<br />
                    Asa Sul, Brasília – DF, 70390-095
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Logo e Descrição */}
            <div className="space-y-4">
              <Image 
                src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/b682c64d-8e91-472b-9a7a-b213f0cdb125.jpg" 
                alt="Logo Luiz Oshiro" 
                width={96}
                height={48}
                loading="lazy"
                className="h-12 w-auto"
              />
              <p className="text-gray-400 leading-relaxed">
                Nutricionista Esportivo e Clínico<br />
                CRN: 1/14729 – DF
              </p>
            </div>

            {/* Contato */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold mb-4">Contato</h3>
              <div className="space-y-3">
                <a 
                  href="https://wa.me/5561992404230" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 hover:text-emerald-400 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>(61) 99240-4230</span>
                </a>
                <a 
                  href="mailto:secretarialuizoshiro@gmail.com"
                  className="flex items-center gap-3 text-gray-400 hover:text-emerald-400 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span>secretarialuizoshiro@gmail.com</span>
                </a>
                <a 
                  href="https://instagram.com/luizoshiro" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 hover:text-emerald-400 transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                  <span>@luizoshiro</span>
                </a>
              </div>
            </div>

            {/* Horários */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold mb-4">Horário de Atendimento</h3>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-emerald-400" />
                  <span>Seg a Sex: 8h às 19h</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-emerald-400" />
                  <span>Sábado: 8h às 13h</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gray-600" />
                  <span>Domingo: Fechado</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="text-center text-gray-400">
              <p>&copy; {new Date().getFullYear()} Luiz Oshiro - Assessoria e Suporte Nutricional. Todos os direitos reservados.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/5561992404230" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 z-50 group flex items-center gap-3"
        aria-label="Contato via WhatsApp"
      >
        <Phone className="w-6 h-6" />
        <span className="text-base font-semibold whitespace-nowrap">
          Estamos online agora
        </span>
      </a>
    </div>
  )
}
