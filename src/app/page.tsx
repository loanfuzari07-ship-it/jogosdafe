
"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  CheckCircle2, 
  ArrowRight,
  Printer,
  ShieldCheck,
  PlusCircle,
  HelpCircle,
  Mail,
  Sparkles,
  Lock,
  Info,
  Brain,
  Dices,
  Puzzle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PlaceHolderImages } from '@/lib/placeholder-images';

// Event Logger
const logEvent = (name: string, data?: any) => {
  console.log(`[Event: ${name}]`, data || '');
};

export default function SalesPage() {
  const [isMounted, setIsMounted] = useState(false);
  const offerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
    logEvent('view_sales_page');
  }, []);

  const handleCheckoutRedirect = (url: string = 'https://pay.wiapy.com/3HL8yRrfWx') => {
    logEvent('click_cta_checkout_redirect', { url });
    window.location.href = url;
  };

  if (!isMounted) return null;

  const heroMainImg = PlaceHolderImages.find(img => img.id === 'hero-main-new')?.imageUrl;
  const heroPatternImg = PlaceHolderImages.find(img => img.id === 'hero-pattern')?.imageUrl;
  const footerBrandImg = PlaceHolderImages.find(img => img.id === 'footer-brand')?.imageUrl;
  const vitrineImages = PlaceHolderImages.filter(img => img.id.startsWith('vitrine-'));
  const bonus1Img = PlaceHolderImages.find(img => img.id === 'bonus-1')?.imageUrl;
  const bonus2Img = PlaceHolderImages.find(img => img.id === 'bonus-2')?.imageUrl;
  const bonus3Img = PlaceHolderImages.find(img => img.id === 'bonus-3')?.imageUrl;
  const bonus4Img = PlaceHolderImages.find(img => img.id === 'bonus-4')?.imageUrl;
  const guaranteeBadgeImg = PlaceHolderImages.find(img => img.id === 'guarantee-badge')?.imageUrl;
  const testimonialsImg = PlaceHolderImages.find(img => img.id === 'testimonials-full')?.imageUrl;

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-white">
      <main className="flex-1 w-full mx-auto flex flex-col items-center max-w-none">
        
        {/* HERO SECTION - SOLID NAVY BLUE WITH PATTERN */}
        <section className="relative w-full bg-[#002147] pt-4 pb-16 md:pt-8 md:pb-24 px-4 overflow-hidden">
           {/* Background Pattern Overlay */}
           {heroPatternImg && (
             <div 
               className="absolute inset-0 opacity-10 pointer-events-none"
               style={{ 
                 backgroundImage: `url('${heroPatternImg}')`,
                 backgroundSize: '300px',
                 backgroundRepeat: 'repeat'
               }}
             />
           )}
           
           <div className="relative z-10 max-w-7xl mx-auto text-center space-y-8 md:space-y-10">
              {/* Main Image - Full width on mobile, larger on desktop */}
              <div className="flex justify-center mb-0 mt-0 -mx-4 md:mx-0">
                <div className="relative w-full max-w-none md:max-w-6xl aspect-[4/3] md:aspect-[16/9]">
                  {heroMainImg ? (
                    <Image 
                      src={heroMainImg}
                      alt="Kit Divina Diversão - Crianças na Mesa"
                      fill
                      className="object-contain"
                      priority
                    />
                  ) : null}
                </div>
              </div>

              {/* Headline */}
              <h1 className="text-4xl md:text-7xl font-headline font-black leading-tight text-white px-2">
                Tire seus filhos das telas e <span className="text-primary block md:inline mt-2 md:mt-0">traga-os para a mesa com Jesus!</span>
              </h1>

              {/* Subheadline */}
              <p className="text-xl md:text-3xl text-white/80 font-bold max-w-4xl mx-auto leading-relaxed px-4">
                Transforme o tempo em família no momento mais esperado do dia e ensine os valores bíblicos através da diversão.
              </p>
           </div>
        </section>

        {/* WHAT YOU GET */}
        <section className="w-full bg-white py-16 md:py-24 px-4">
           <div className="max-w-6xl mx-auto space-y-12 md:space-y-20">
              
              {/* Marquee Showcase */}
              <div className="relative w-full overflow-hidden py-4 -mt-12 md:-mt-20">
                <div className="animate-marquee flex items-center gap-6">
                  {[...vitrineImages, ...vitrineImages].map((img, i) => (
                    <div key={`${img.id}-${i}`} className="relative w-64 h-80 md:w-80 md:h-[28rem] rounded-[2rem] overflow-hidden shadow-xl border-4 border-white shrink-0 group hover:scale-105 transition-transform cursor-default">
                       {img.imageUrl ? (
                         <Image 
                           src={img.imageUrl}
                           alt={img.description}
                           fill
                           className="object-cover"
                           sizes="(max-width: 768px) 256px, 320px"
                         />
                       ) : null}
                    </div>
                  ))}
                </div>
              </div>

              {/* DETAILED GAMES LIST SECTION */}
              <div className="space-y-12 md:space-y-16">
                <h2 className="text-3xl md:text-6xl font-headline font-black text-center text-foreground px-4">
                  São +20 Jogos Bíblicos Incríveis!
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  {/* Memória e Associação */}
                  <div className="bg-[#FFFCEB] p-8 md:p-10 rounded-[3rem] shadow-sm border border-yellow-100 flex flex-col gap-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-[#F5C73D] p-3 rounded-full text-white">
                        <Brain className="w-6 h-6 md:w-8 md:h-8" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-headline font-black">Memória e Associação</h3>
                    </div>
                    <ul className="space-y-3">
                      {[
                        "Jogo da Memória Versículos",
                        "Jogos da Memória – Casais Bíblicos",
                        "Mico Bíblico",
                        "Mico Bíblico Casais",
                        "Dominó – Milagres de Jesus"
                      ].map((game, i) => (
                        <li key={i} className="flex items-start gap-3 text-lg md:text-xl font-bold text-foreground/80">
                          <div className="w-2 h-2 rounded-full bg-[#F5C73D] mt-2.5 shrink-0" />
                          {game}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Perguntas e Descoberta */}
                  <div className="bg-[#F0F7FF] p-8 md:p-10 rounded-[3rem] shadow-sm border border-blue-100 flex flex-col gap-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-[#0080FF] p-3 rounded-full text-white">
                        <HelpCircle className="w-6 h-6 md:w-8 md:h-8" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-headline font-black">Perguntas e Descoberta</h3>
                    </div>
                    <ul className="space-y-3">
                      {[
                        "Quem Sou Eu Bíblico",
                        "Quem Sou Eu Casais",
                        "Que Livro é Esse",
                        "Quiz Bíblico",
                        "Tá na Bíblia",
                        "Verdade ou Mentira Bíblico",
                        "Jogo das 3 Pistas"
                      ].map((game, i) => (
                        <li key={i} className="flex items-start gap-3 text-lg md:text-xl font-bold text-foreground/80">
                          <div className="w-2 h-2 rounded-full bg-[#0080FF] mt-2.5 shrink-0" />
                          {game}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Clássicos da Bíblia */}
                  <div className="bg-[#F7FBEB] p-8 md:p-10 rounded-[3rem] shadow-sm border border-secondary/20 flex flex-col gap-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-[#BDE630] p-3 rounded-full text-foreground">
                        <Dices className="w-6 h-6 md:w-8 md:h-8" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-headline font-black">Clássicos da Bíblia</h3>
                    </div>
                    <ul className="space-y-3">
                      {[
                        "Bingo de Jesus",
                        "Jogo da Velha",
                        "Uno Bíblico",
                        "Super Trunfo Livros",
                        "Siga a Cristo"
                      ].map((game, i) => (
                        <li key={i} className="flex items-start gap-3 text-lg md:text-xl font-bold text-foreground/80">
                          <div className="w-2 h-2 rounded-full bg-[#BDE630] mt-2.5 shrink-0" />
                          {game}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Atividade e Desafios */}
                  <div className="bg-[#F0F9F0] p-8 md:p-10 rounded-[3rem] shadow-sm border border-green-100 flex flex-col gap-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-[#33A81F] p-3 rounded-full text-white">
                        <Puzzle className="w-6 h-6 md:w-8 md:h-8" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-headline font-black">Atividade e Desafios</h3>
                    </div>
                    <ul className="space-y-3">
                      {[
                        "Biblicamente",
                        "Encontre – Spot It",
                        "Jogo das Emoções Bíblicas",
                        "Passatempo Bíblico",
                        "Quebra-Cabeças"
                      ].map((game, i) => (
                        <li key={i} className="flex items-start gap-3 text-lg md:text-xl font-bold text-foreground/80">
                          <div className="w-2 h-2 rounded-full bg-[#33A81F] mt-2.5 shrink-0" />
                          {game}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
           </div>
        </section>

        {/* BENEFITS SECTION - UNIQUE LIGHT BLUE BACKGROUND */}
        <section className="w-full bg-[#F0F7FF] py-16 md:py-24 px-4">
           <div className="max-w-6xl mx-auto space-y-12 md:space-y-16">
              <div className="text-center space-y-6">
                <h2 className="text-3xl md:text-6xl font-headline font-black text-foreground px-4 leading-tight">
                  O Kit Jogos da Fé foi criado exatamente para:
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 px-4">
                {[
                  "Tornar o aprendizado da Bíblia mais interessante",
                  "Criar momentos especiais em família",
                  "Diminuir drasticamente o tempo de tela",
                  "Ensinar valores cristãos de forma leve e natural"
                ].map((benefit, i) => (
                  <div key={i} className="flex flex-col items-center text-center gap-8 bg-white p-12 md:p-16 rounded-[3rem] shadow-xl border-2 border-primary/5 group hover:shadow-2xl transition-all">
                    <div className="bg-[#BDE630] text-white p-5 rounded-[2.5rem] shadow-lg group-hover:scale-110 transition-transform">
                      <CheckCircle2 className="w-10 h-10 md:w-14 md:h-14" />
                    </div>
                    <span className="font-black text-2xl md:text-4xl text-foreground leading-[1.2] px-2">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
           </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="w-full bg-background py-16 md:py-24 px-4">
           <div className="max-w-6xl mx-auto space-y-12 md:space-y-20">
              <h2 className="text-3xl md:text-6xl font-headline font-black text-center text-foreground px-4">E é tudo muito simples...</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card className="border-none bg-white rounded-[3rem] hover:shadow-2xl transition-all overflow-hidden group">
                  <CardContent className="p-10 md:p-12 space-y-6 text-center">
                    <div className="w-20 h-20 bg-accent/10 rounded-[2rem] flex items-center justify-center text-accent mx-auto group-hover:bg-accent group-hover:text-white transition-all shadow-inner">
                      <Mail className="w-10 h-10" />
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-2xl md:text-3xl font-headline font-black text-foreground">1. Receba Agora</h4>
                      <p className="text-foreground/70 text-lg md:text-xl font-bold leading-relaxed">
                        Receba todo o material no seu E-mail e <span className="text-success font-black">WhatsApp</span>
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none bg-white rounded-[3rem] hover:shadow-2xl transition-all overflow-hidden group">
                  <CardContent className="p-10 md:p-12 space-y-6 text-center">
                    <div className="w-20 h-20 bg-secondary/20 rounded-[2rem] flex items-center justify-center text-secondary mx-auto group-hover:bg-secondary group-hover:text-white transition-all shadow-inner">
                      <Printer className="w-10 h-10" />
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-2xl md:text-3xl font-headline font-black text-foreground">2. Imprima Fácil</h4>
                      <p className="text-foreground/70 text-lg md:text-xl font-bold leading-relaxed">
                        Enviamos junto um guia simples de como imprimir e guardar pra não ter erros.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none bg-white rounded-[3rem] hover:shadow-2xl transition-all overflow-hidden group">
                  <CardContent className="p-10 md:p-12 space-y-6 text-center">
                    <div className="w-20 h-20 bg-primary/20 rounded-[2rem] flex items-center justify-center text-primary mx-auto group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
                      <Sparkles className="w-10 h-10" />
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-2xl md:text-3xl font-headline font-black text-foreground">3. Divirtam-se</h4>
                      <p className="text-foreground/70 text-lg md:text-xl font-bold leading-relaxed">
                        Crie momentos inesquecíveis em família com muitas diversão e fé!
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-8 md:mt-16 bg-primary/10 border-4 border-dashed border-primary/30 p-8 md:p-12 rounded-[3rem] text-center max-w-4xl mx-auto shadow-xl hover:scale-[1.01] transition-transform">
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
                  <div className="bg-primary/20 p-4 rounded-2xl">
                    <Info className="w-10 h-10 text-primary shrink-0" />
                  </div>
                  <p className="text-xl md:text-3xl font-black text-foreground leading-tight">
                    Todos os jogos vem com manual e instruções de como jogar, simples e fácil.
                  </p>
                </div>
              </div>
           </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="w-full bg-[#F0F7FF] py-16 md:py-24 px-4 text-center">
           <div className="max-w-6xl mx-auto space-y-12 md:space-y-16 text-center">
              <h2 className="text-3xl md:text-6xl font-headline font-black text-center text-foreground px-4">Quem comprou, amou:</h2>
              <div className="max-w-5xl mx-auto">
                <div className="relative w-full rounded-[3rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
                  {testimonialsImg ? (
                    <Image 
                      src={testimonialsImg}
                      alt="Depoimentos de clientes"
                      width={1200}
                      height={800}
                      className="w-full h-auto"
                      priority
                    />
                  ) : null}
                </div>
              </div>
           </div>
        </section>

        {/* BONUS */}
        <section className="w-full bg-white py-16 md:py-24 px-4">
           <div className="max-w-6xl mx-auto space-y-12 md:space-y-20">
              <div className="text-center space-y-4">
                <h2 className="text-3xl md:text-6xl font-headline font-black text-foreground px-4 leading-tight">
                  Receba 4 bônus especiais comprando hoje:
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
                {[
                  { 
                    id: 'bonus-1',
                    title: "Albúm de Figurinhas Heróis da Fé", 
                    desc: "Figurinhas Incríveis para colar, aprender e se inspirar! Com todos os considerados Heróis da Fé",
                    img: bonus1Img
                  },
                  { 
                    id: 'bonus-2',
                    title: "Meu Primeiro Guia de Oração", 
                    desc: "Um super guia divertido ensinando a criança a orar, com atividades para desenvolver o Espiritual.",
                    img: bonus2Img
                  },
                  { 
                    id: 'bonus-3',
                    title: "Cartões de Memorização", 
                    desc: "Cartões de memorização Bíblica, para sua criança ter a Palavra de Deus na ponta da língua.",
                    img: bonus3Img
                  },
                  { 
                    id: 'bonus-4',
                    title: "6 Jogos Bíblicos Online Interativos", 
                    desc: "A tela também pode ser sua aliada. Você terá acesso a 6 jogos bíblicos interativos, pra jogar direto do celular, tablet ou computador.",
                    img: bonus4Img
                  }
                ].map((bonus, i) => (
                  <div key={i} className="bg-background p-8 rounded-[3rem] border-4 border-primary border-dashed relative shadow-2xl hover:scale-[1.02] transition-transform flex flex-col items-center">
                    <div className="absolute -top-6 -left-6 bg-primary text-foreground font-black px-6 py-2 rounded-full text-sm md:text-base shadow-lg z-10">BÔNUS {i+1}</div>
                    <div className="space-y-6 w-full text-center">
                      <div className="relative w-full aspect-square rounded-[2rem] overflow-hidden shadow-xl border-4 border-white mb-6">
                         {bonus.img ? (
                           <Image 
                             src={bonus.img}
                             alt={bonus.title}
                             fill
                             className="object-cover"
                             sizes="(max-width: 768px) 100vw, 50vw"
                         />
                         ) : null}
                      </div>
                      <h4 className="text-2xl md:text-3xl font-headline font-black leading-tight">{bonus.title}</h4>
                      <p className="text-foreground/70 text-lg font-bold leading-relaxed">{bonus.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
           </div>
        </section>

        {/* OFFER BOX */}
        <section id="offer" ref={offerRef} className="w-full bg-background py-16 md:py-24 px-4">
           <div className="max-w-6xl mx-auto space-y-16 md:space-y-24">
              <h2 className="text-3xl md:text-6xl font-headline font-black text-center text-foreground px-4">Escolha o melhor kit para você:</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                
                {/* PLANO BÁSICO */}
                <div className="bg-white rounded-[3rem] p-0 border-2 border-border flex flex-col h-full shadow-lg relative overflow-hidden group hover:border-primary/50 transition-all">
                  <div className="bg-muted/30 py-8 px-8 border-b border-border text-center">
                    <h3 className="text-3xl md:text-4xl font-headline font-black text-foreground">KIT BÁSICO</h3>
                  </div>
                  <div className="p-8 md:p-12 flex-1 space-y-6">
                    <div className="space-y-4">
                      {[
                        { text: "+20 Jogos Bíblicos Incríveis", icon: <CheckCircle2 className="w-6 h-6 text-muted-foreground shrink-0" /> },
                        { text: "Guia Simples de Como Imprimir", icon: <CheckCircle2 className="w-6 h-6 text-muted-foreground shrink-0" /> }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-4 text-left p-4 rounded-2xl bg-muted/20">
                          {item.icon}
                          <span className="font-bold text-lg text-foreground/80">{item.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-8 md:p-12 bg-white space-y-6 text-center border-t border-border">
                    <div className="text-5xl md:text-6xl font-headline font-black text-foreground">R$ 10,00</div>
                    <Button 
                      onClick={() => handleCheckoutRedirect()}
                      size="lg" 
                      className="h-16 w-full text-xl font-black bg-foreground text-white hover:bg-foreground/90 rounded-full transition-all"
                    >
                      QUERO O KIT BÁSICO
                    </Button>
                  </div>
                </div>

                {/* SUPER OFERTA */}
                <div className="bg-white rounded-[3rem] p-0 border-8 border-[#002147] flex flex-col h-full shadow-[0_30px_60px_rgba(0,33,71,0.15)] relative overflow-visible transform md:scale-105 z-20">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-red-600 text-white font-black px-8 py-2 rounded-full text-lg shadow-xl z-30 animate-pulse whitespace-nowrap">
                    🔥 MAIS VENDIDO
                  </div>

                  <div className="bg-[#002147] py-10 px-8 text-center rounded-t-[1.5rem]">
                    <h3 className="text-3xl md:text-5xl font-headline font-black text-white">SUPER KIT</h3>
                  </div>

                  <div className="p-8 md:p-10 flex-1 relative z-10 space-y-6">
                    <div className="space-y-4">
                      {[
                        { text: "+20 Jogos Bíblicos Incríveis", icon: <CheckCircle2 className="w-6 h-6 text-success shrink-0" /> },
                        { text: "Guia Simples de Como Imprimir", icon: <CheckCircle2 className="w-6 h-6 text-success shrink-0" /> },
                        { text: "BÔNUS: Albúm de Figurinhas Heróis da Fé", icon: <CheckCircle2 className="w-6 h-6 text-success shrink-0" /> },
                        { text: "BÔNUS: Meu Primeiro Guia de Oração", icon: <CheckCircle2 className="w-6 h-6 text-success shrink-0" /> },
                        { text: "BÔNUS: Cartões de Memorização Bíblica", icon: <CheckCircle2 className="w-6 h-6 text-success shrink-0" /> },
                        { text: "BÔNUS: 6 Jogos Bíblicos Online Interativos", icon: <CheckCircle2 className="w-6 h-6 text-success shrink-0" /> },
                        { text: "Suporte e Acesso Vitalício", icon: <CheckCircle2 className="w-6 h-6 text-success shrink-0" /> },
                        { text: "30 Dias de Garantia", icon: <CheckCircle2 className="w-6 h-6 text-success shrink-0" /> }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-4 text-left bg-background p-4 rounded-2xl shadow-sm border border-[#002147]/10">
                          {item.icon}
                          <span className="font-black text-base md:text-lg text-foreground">{item.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-8 md:p-12 bg-[#002147]/5 space-y-6 text-center relative z-10 border-t border-[#002147]/20">
                    <div className="space-y-1">
                      <span className="text-muted-foreground line-through text-lg font-bold">De R$ 127,00 por</span>
                      <div className="text-7xl md:text-8xl font-headline font-black text-success drop-shadow-sm">R$ 27,00</div>
                    </div>
                    <Button 
                      onClick={() => handleCheckoutRedirect()}
                      size="lg" 
                      className="h-16 md:h-20 w-full text-lg md:text-2xl font-black bg-success text-white hover:bg-success/90 rounded-full shadow-[0_15px_40px_rgba(51,168,31,0.4)] transition-all hover:scale-105 active:scale-95 animate-pulse-cta"
                    >
                      QUERO O SUPER KIT
                    </Button>
                    <div className="flex justify-center">
                      <div className="flex items-center gap-2 font-black text-sm md:text-base text-black">
                        <Lock className="w-5 h-5 text-success" />
                        <span>Acesso imediato • Pagamento 100% Seguro</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
           </div>
        </section>

        {/* GUARANTEE */}
        <section className="w-full bg-white py-16 md:py-24 px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6 md:space-y-10 bg-background/50 p-12 md:p-20 rounded-[3rem] border-4 border-dashed border-primary/20 shadow-inner">
            <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto">
              {guaranteeBadgeImg ? (
                <Image 
                  src={guaranteeBadgeImg}
                  alt="Garantia de 30 Dias"
                  fill
                  className="object-contain"
                />
              ) : null}
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-headline font-black text-foreground">Garantia Total de 30 dias</h2>
              <p className="text-xl md:text-2xl text-foreground/80 font-bold px-2 leading-relaxed">
                Se você não ficar 100% satisfeito com o material, devolvemos seu dinheiro integralmente em até 30 dias. Simples e sem burocracia.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="w-full bg-background py-16 md:py-24 px-4">
          <div className="max-w-4xl mx-auto space-y-12 md:space-y-20">
            <h2 className="text-3xl md:text-6xl font-headline font-black text-center text-foreground px-4">Dúvidas Frequentes</h2>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {[
                { 
                  q: "Esses jogos realmente ajudam as crianças a aprender a Bíblia?", 
                  a: "Sim. As crianças aprendem muito mais quando participam ativamente das histórias.\nOs jogos foram pensados justamente para transformar o ensino bíblico em momentos divertidos e fáceis de entender." 
                },
                { 
                  q: "Preciso comprar algum material especial?", 
                  a: "Não.\nOs jogos são prontos para imprimir e podem ser utilizados com materiais simples que você já tem em casa, como papel, tesoura e canetas." 
                },
                { 
                  q: "Para qual idade os jogos são indicados?", 
                  a: "Os jogos foram pensados principalmente para crianças de 4 a 12 anos, podendo ser adaptados facilmente para diferentes idades." 
                },
                { 
                  q: "Eu preciso ter experiência ensinando a Bíblia?", 
                  a: "Não.\nOs jogos são simples e fáceis de aplicar. Mesmo que você nunca tenha ensinado antes, conseguirá usar as atividades sem dificuldade." 
                },
                { 
                  q: "Como recebo o material?", 
                  a: "Assim que o pagamento for confirmado, você receberá o material digital diretamente no seu e-mail e também pelo WhatsApp." 
                },
                { 
                  q: "Por quanto tempo terei acesso?", 
                  a: "O material é seu e poderá ser utilizado sempre que quiser.\nVocê poderá baixar e imprimir os jogos quantas vezes desejar." 
                },
                { 
                  q: "E se eu não gostar?", 
                  a: "Você terá 30 dias de garantia.\nSe por qualquer motivo achar que o material não é para você, basta solicitar o reembolso dentro desse período." 
                }
              ].map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-b-4 border-primary/10 px-4 md:px-8 py-2 hover:bg-primary/5 transition-colors rounded-[2rem] bg-white">
                  <AccordionTrigger className="text-lg md:text-2xl font-black hover:text-accent text-left no-underline">{item.q}</AccordionTrigger>
                  <AccordionContent className="text-foreground/70 text-lg md:text-xl leading-relaxed font-bold pb-6 whitespace-pre-line">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Footer */}
        <footer className="w-full bg-[#002147] py-16 md:py-24 px-4 text-white space-y-12">
           <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-6">
              <div className="relative w-full max-w-[300px] aspect-[3/1]">
                {footerBrandImg ? (
                  <Image 
                    src={footerBrandImg}
                    alt="Kit Divina Diversão"
                    fill
                    className="object-contain"
                  />
                ) : null}
              </div>
              <div className="space-y-2">
                <p className="text-lg font-bold">© 2026 Todos os direitos reservados.</p>
                <p className="text-sm font-medium opacity-80">Ensinando a Palavra de forma divertida e em família.</p>
              </div>
           </div>

           <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 border-y border-white/10 py-12">
              <div className="space-y-6 text-center md:text-left">
                <h4 className="text-lg font-black uppercase tracking-widest opacity-60">Links</h4>
                <ul className="space-y-4">
                  <li><button className="text-xl md:text-2xl font-bold hover:underline">Política de Privacidade</button></li>
                  <li><button className="text-xl md:text-2xl font-bold hover:underline">Termos de Uso</button></li>
                </ul>
              </div>

              <div className="space-y-6 text-center md:text-left">
                <h4 className="text-lg font-black uppercase tracking-widest opacity-60">Suporte</h4>
                <ul className="space-y-4">
                  <li className="flex items-center justify-center md:justify-start gap-4 text-xl md:text-2xl font-bold">
                    <Mail className="w-6 h-6 shrink-0" />
                    <span className="break-all">suporte.sabidinhokids@gmail.com</span>
                  </li>
                  <li className="flex items-center justify-center md:justify-start gap-4 text-xl md:text-2xl font-bold">
                    <HelpCircle className="w-6 h-6 shrink-0" />
                    <span>Resposta em até 24h</span>
                  </li>
                </ul>
              </div>
           </div>
        </footer>
      </main>
    </div>
  );
}
