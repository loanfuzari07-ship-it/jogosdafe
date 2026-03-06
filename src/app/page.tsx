"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  CheckCircle2, 
  Users, 
  Gamepad2, 
  Heart, 
  ArrowRight,
  Printer,
  ShieldCheck,
  PlusCircle,
  HelpCircle,
  X,
  AlertCircle,
  Zap,
  Clock,
  Star,
  Info,
  Loader2,
  Layers,
  LayoutGrid,
  Brain,
  Trophy,
  Mail,
  Sparkles,
  Smartphone,
  Monitor,
  Tablet,
  Check,
  Dices,
  Puzzle,
  Target,
  MessageCircle,
  BookOpen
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
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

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

  const handleCheckoutRedirect = () => {
    logEvent('click_cta_checkout_redirect');
    window.location.href = 'https://pay.wiapy.com/3HL8yRrfWx';
  };

  if (!isMounted) return null;

  const logoImg = PlaceHolderImages.find(img => img.id === 'logo-imgur')?.imageUrl;
  const heroMainImg = PlaceHolderImages.find(img => img.id === 'hero-main-new')?.imageUrl;
  
  // Vitrine Images
  const vitrineImages = PlaceHolderImages.filter(img => img.id.startsWith('vitrine-'));
  
  // Bonus Images
  const bonus1Img = PlaceHolderImages.find(img => img.id === 'bonus-1')?.imageUrl;
  const bonus2Img = PlaceHolderImages.find(img => img.id === 'bonus-2')?.imageUrl;
  const bonus3Img = PlaceHolderImages.find(img => img.id === 'bonus-3')?.imageUrl;
  const offerDisplayImg = PlaceHolderImages.find(img => img.id === 'offer-display')?.imageUrl;
  const guaranteeBadgeImg = PlaceHolderImages.find(img => img.id === 'guarantee-badge')?.imageUrl;
  const testimonialsImg = PlaceHolderImages.find(img => img.id === 'testimonials-full')?.imageUrl;

  // Online Games Bonus Images
  const onlineGames = [
    { id: 'online-game-1', title: 'A Criação de Deus', desc: 'Aprenda sobre os 7 dias da criação' },
    { id: 'online-game-2', title: 'Caim e Abel', desc: 'Aprenda a importância de um coração puro' },
    { id: 'online-game-3', title: 'Noé e a Arca', desc: 'Aprenda sobre fé e obediência a Deus' },
    { id: 'online-game-4', title: 'Abraão', desc: 'O pai da fé e suas promessas' },
    { id: 'online-game-5', title: 'Esaú e Jacó', desc: 'Aprenda sobre escolhas e consequências' },
    { id: 'online-game-6', title: 'José do Egito', desc: 'De escravo a governador' },
  ].map(game => ({
    ...game,
    imageUrl: PlaceHolderImages.find(img => img.id === game.id)?.imageUrl
  }));

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-white">
      <main className="flex-1 w-full mx-auto flex flex-col items-center max-w-none">
        
        {/* HERO SECTION */}
        <section className="w-full bg-gradient-to-b from-blue-200 via-blue-50 to-white pt-4 pb-16 md:pt-8 md:pb-24 px-4">
           <div className="max-w-5xl mx-auto text-center space-y-8 md:space-y-10">
              {/* Main Image */}
              <div className="flex justify-center mb-0 mt-0">
                <div className="relative w-full max-w-5xl aspect-video md:aspect-[16/9]">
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

              {/* Headline with Highlight */}
              <h1 className="text-4xl md:text-7xl font-headline font-black leading-tight text-foreground">
                Tire seus filhos das telas e <span className="text-accent underline decoration-primary decoration-4 md:decoration-8 underline-offset-4 md:underline-offset-8">traga-os para a mesa com Jesus!</span>
              </h1>

              {/* Subheadline */}
              <p className="text-xl md:text-3xl text-foreground/90 font-bold max-w-4xl mx-auto leading-relaxed">
                Transforme o tempo em família no momento mais esperado do dia e ensine os valores bíblicos através da diversão.
              </p>
           </div>
        </section>

        {/* WHAT YOU GET */}
        <section className="w-full bg-white py-16 md:py-24 px-4">
           <div className="max-w-6xl mx-auto space-y-12 md:space-y-20">
              
              {/* Image Showcase (Marquee) */}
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

              <div className="text-center space-y-6">
                <h2 className="text-3xl md:text-6xl font-headline font-black text-foreground px-4">São +20 jogos pra se divertir muito em família</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 px-4">
                {/* Category 1: Memória e Associação */}
                <div className="bg-primary/5 p-10 rounded-[3rem] border-2 border-primary/10 shadow-xl space-y-6 hover:translate-y-[-5px] transition-transform">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary text-white p-4 rounded-2xl shadow-lg">
                      <Dices className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-headline font-black text-foreground">Memória e Associação</h3>
                  </div>
                  <ul className="grid grid-cols-1 gap-4">
                    {[
                      "Jogo da Memória Versículos",
                      "Jogos da Memória – Casais Bíblicos",
                      "Mico Bíblico",
                      "Mico Bíblico Casais",
                      "Dominó – Milagres de Jesus"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 font-bold text-lg text-foreground/80 leading-tight">
                        <div className="w-2.5 h-2.5 bg-primary rounded-full shrink-0 mt-2" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Category 2: Perguntas e Descoberta */}
                <div className="bg-accent/5 p-10 rounded-[3rem] border-2 border-accent/10 shadow-xl space-y-6 hover:translate-y-[-5px] transition-transform">
                  <div className="flex items-center gap-4">
                    <div className="bg-accent text-white p-4 rounded-2xl shadow-lg">
                      <Brain className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-headline font-black text-foreground">Perguntas e Descoberta</h3>
                  </div>
                  <ul className="grid grid-cols-1 gap-4">
                    {[
                      "Quem Sou Eu Bíblico",
                      "Quem Sou Eu Casais",
                      "Que Livro é Esse",
                      "Quiz Bíblico",
                      "Tá na Bíblia",
                      "Verdade ou Mentira Bíblico",
                      "Jogo das 3 Pistas"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 font-bold text-lg text-foreground/80 leading-tight">
                        <div className="w-2.5 h-2.5 bg-accent rounded-full shrink-0 mt-2" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Category 3: Clássicos da Bíblia */}
                <div className="bg-secondary/10 p-10 rounded-[3rem] border-2 border-secondary/10 shadow-xl space-y-6 hover:translate-y-[-5px] transition-transform">
                  <div className="flex items-center gap-4">
                    <div className="bg-secondary text-foreground p-4 rounded-2xl shadow-lg">
                      <Target className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-headline font-black text-foreground">Clássicos da Bíblia</h3>
                  </div>
                  <ul className="grid grid-cols-1 gap-4">
                    {[
                      "Bingo de Jesus",
                      "Jogo da Velha",
                      "Uno Bíblico",
                      "Super Trunfo Livros",
                      "Siga a Cristo"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 font-bold text-lg text-foreground/80 leading-tight">
                        <div className="w-2.5 h-2.5 bg-secondary rounded-full shrink-0 mt-2" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Category 4: Atividade e Desafios */}
                <div className="bg-success/5 p-10 rounded-[3rem] border-2 border-success/10 shadow-xl space-y-6 hover:translate-y-[-5px] transition-transform">
                  <div className="flex items-center gap-4">
                    <div className="bg-success text-white p-4 rounded-2xl shadow-lg">
                      <Puzzle className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-headline font-black text-foreground">Atividade e Desafios</h3>
                  </div>
                  <ul className="grid grid-cols-1 gap-4">
                    {[
                      "Biblicamente",
                      "Encontre – Spot It",
                      "Jogo das Emoções Bíblicas",
                      "Passatempo Bíblico",
                      "Quebra-Cabeças"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 font-bold text-lg text-foreground/80 leading-tight">
                        <div className="w-2.5 h-2.5 bg-success rounded-full shrink-0 mt-2" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
           </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="w-full bg-background py-16 md:py-24 px-4">
           <div className="max-w-6xl mx-auto space-y-12 md:space-y-20">
              <h2 className="text-3xl md:text-6xl font-headline font-black text-center text-foreground px-4">E é tudo muito simples...</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Step 1 */}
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

                {/* Step 2 */}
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

                {/* Step 3 */}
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

              {/* INFO BOX - MANUAL E INSTRUÇÕES */}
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

        {/* BENEFITS */}
        <section className="w-full bg-white py-16 md:py-24 px-4">
           <div className="max-w-6xl mx-auto space-y-12 md:space-y-20">
              <h2 className="text-3xl md:text-6xl font-headline font-black text-center text-foreground px-4">O Kit Jogos da Fé foi criado exatamente para:</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                {[
                  "Tornar o aprendizado da Bíblia mais interessante",
                  "Criar momentos especiais em família",
                  "Diminuir drasticamente o tempo de tela",
                  "Ensinar valores cristãos de forma leve e natural"
                ].map((benefit, i) => (
                  <div key={i} className="flex flex-col items-center text-center gap-6 bg-background p-10 md:p-14 rounded-[3rem] shadow-xl border-2 border-secondary/10 group hover:bg-secondary/5 transition-all">
                    <div className="bg-secondary text-white p-4 rounded-[2rem] shadow-lg group-hover:scale-110 transition-transform">
                      <CheckCircle2 className="w-8 h-8 md:w-12 md:h-12" />
                    </div>
                    <span className="font-black text-xl md:text-3xl text-foreground leading-tight">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
           </div>
        </section>

        {/* FOR WHOM IT IS INDICATED */}
        <section className="w-full bg-blue-50/50 py-16 md:py-24 px-4">
           <div className="max-w-6xl mx-auto space-y-12 md:space-y-20">
              <h2 className="text-3xl md:text-6xl font-headline font-black text-center text-foreground px-4">Pra quem é indicado</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                {/* Parents */}
                <div className="relative group">
                  <div className="absolute inset-0 bg-primary/20 rounded-[3rem] rotate-1 group-hover:rotate-0 transition-transform duration-300" />
                  <div className="relative bg-primary/10 p-10 md:p-14 rounded-[3rem] border-2 border-primary/20 shadow-xl space-y-8 flex flex-col items-center text-center h-full">
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-primary rounded-[2rem] flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                      <Users className="w-10 h-10 md:w-12 md:h-12" />
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-3xl md:text-5xl font-headline font-black text-foreground">Pais</h3>
                      <p className="text-foreground/70 text-xl md:text-2xl font-bold leading-relaxed">
                        Que querem ensinar a Bíblia aos filhos de forma divertida, criando momentos em família mesmo com a rotina corrida.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Educators */}
                <div className="relative group">
                  <div className="absolute inset-0 bg-accent/20 rounded-[3rem] -rotate-1 group-hover:rotate-0 transition-transform duration-300" />
                  <div className="relative bg-accent/5 p-10 md:p-14 rounded-[3rem] border-2 border-accent/20 shadow-xl space-y-8 flex flex-col items-center text-center h-full">
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-accent rounded-[2rem] flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                      <BookOpen className="w-10 h-10 md:w-12 md:h-12" />
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-3xl md:text-5xl font-headline font-black text-foreground">Educadores</h3>
                      <p className="text-foreground/70 text-xl md:text-2xl font-bold leading-relaxed">
                        Que buscam atividades bíblicas prontas para tornar o ensino mais dinâmico e envolvente.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
           </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="w-full bg-background py-16 md:py-24 px-4 text-center">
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
                <h2 className="text-3xl md:text-6xl font-headline font-black text-foreground px-4">Levando hoje você garante alguns bônus especiais:</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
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
                             sizes="(max-width: 768px) 100vw, 33vw"
                         />
                         ) : null}
                      </div>
                      <h4 className="text-2xl md:text-3xl font-headline font-black leading-tight">{bonus.title}</h4>
                      <p className="text-foreground/70 text-lg font-bold leading-relaxed">{bonus.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* MEGA BONUS SECTION */}
              <div className="mt-20 md:mt-32 space-y-12 md:space-y-20">
                <div className="text-center space-y-6">
                  <div className="inline-block px-8 py-4 bg-accent text-white rounded-full shadow-xl">
                    <h2 className="text-3xl md:text-5xl font-headline font-black uppercase tracking-tight">
                      E UM SUPER BÔNUS MEGA ESPECIAL:
                    </h2>
                  </div>
                  <p className="text-xl md:text-2xl font-black text-destructive animate-pulse">
                    Somente para as primeiras 50 pessoas que levarem hoje:
                  </p>
                  <h3 className="text-4xl md:text-7xl font-headline font-black text-accent underline decoration-primary decoration-8 underline-offset-8">
                    6 Jogos Bíblicos Online Interativos
                  </h3>
                  <p className="text-xl md:text-2xl text-foreground/80 font-bold max-w-4xl mx-auto leading-relaxed">
                    Seus filhos vão mergulhar nas aventuras dos maiores heróis da Bíblia através de jogos digitais com perguntas e respostas!
                  </p>
                  
                  {/* Info Box */}
                  <div className="flex justify-center">
                    <div className="bg-secondary/10 border-2 border-secondary/30 px-10 py-6 rounded-3xl flex items-center gap-6 shadow-md">
                      <div className="flex gap-2">
                         <Smartphone className="w-8 h-8 text-secondary" />
                         <Tablet className="w-8 h-8 text-secondary" />
                         <Monitor className="w-8 h-8 text-secondary" />
                      </div>
                      <span className="text-secondary-foreground font-black text-lg md:text-2xl">
                        Direto do tablet, celular ou computador.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
                  {onlineGames.map((game, i) => (
                    <Card key={i} className="border-none bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all group">
                      <div className="relative aspect-[16/10]">
                        {game.imageUrl ? (
                          <Image 
                            src={game.imageUrl}
                            alt={game.title}
                            fill
                            className="object-cover transition-transform group-hover:scale-110 duration-500"
                          />
                        ) : null}
                        <div className="absolute top-4 right-4 z-10">
                          <Badge className="bg-primary text-foreground font-black px-4 py-1.5 rounded-full text-xs shadow-lg uppercase tracking-widest">EXCLUSIVO</Badge>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      </div>
                      <CardContent className="p-8 space-y-3">
                        <h4 className="text-2xl font-headline font-black text-foreground group-hover:text-accent transition-colors">{game.title}</h4>
                        <p className="text-muted-foreground font-bold text-lg leading-snug">{game.desc}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
           </div>
        </section>

        {/* OFFER BOX */}
        <section id="offer" ref={offerRef} className="w-full bg-background py-16 md:py-24 px-4">
           <div className="max-w-4xl mx-auto bg-primary/10 rounded-[3rem] md:rounded-[5rem] p-8 md:p-20 border-8 border-primary space-y-10 md:space-y-16 text-center relative overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.1)]">
              <div className="absolute top-0 right-0 w-40 h-40 md:w-60 md:h-60 bg-primary/20 rounded-bl-full -mr-20 -mt-20" />
              
              <div className="space-y-4 md:space-y-6 relative z-10 text-center">
                <h2 className="text-3xl md:text-7xl font-headline font-black leading-tight text-foreground">
                  Garanta agora seu Kit Divina Diversão
                </h2>

                {/* Full Image Display */}
                <div className="relative w-full aspect-[4/3] -mx-4 md:mx-0 w-[calc(100%+2rem)] md:w-full">
                   {offerDisplayImg ? (
                     <Image 
                       src={offerDisplayImg}
                       alt="Kit Divina Diversão"
                       fill
                       className="object-contain"
                       priority
                       sizes="(max-width: 768px) 100vw, 1152px"
                     />
                   ) : null}
                </div>

                <p className="font-black text-orange-500 tracking-[0.2em] text-sm md:text-xl uppercase bg-white/50 inline-block px-6 py-2 rounded-full shadow-sm">Oferta Especial de Lançamento</p>
              </div>

              <div className="space-y-4 md:space-y-6 max-w-lg mx-auto relative z-10">
                {[
                  { text: "+30 Jogos Bíblicos Para Imprimir", icon: <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-success shrink-0" /> },
                  { text: "Bônus: Albúm de Figurinhas Heróis da Fé", icon: <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-success shrink-0" /> },
                  { text: "Bônus: Meu Primeiro Guia de Oração", icon: <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-success shrink-0" /> },
                  { text: "Bônus: Cartões de Memorização Bíblica", icon: <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-success shrink-0" /> },
                  { text: "6 Jogos Bíblicos Online Interativos (MEGA BÔNUS)", icon: <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-success shrink-0" /> },
                  { text: "Suporte", icon: <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-success shrink-0" /> },
                  { text: "Guia Simples de Como Imprimir", icon: <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-success shrink-0" /> },
                  { text: "30 Dias de Garantia", icon: <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-success shrink-0" /> },
                  { text: "Acesso Vitalício", icon: <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-success shrink-0" /> }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-left bg-white p-6 rounded-[2rem] shadow-md border-2 border-primary/5">
                    {item.icon}
                    <span className="font-black text-base md:text-xl text-foreground/90">{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-8 relative z-10">
                <div className="space-y-2">
                  <span className="text-muted-foreground line-through text-xl md:text-2xl font-bold">De R$ 127,00 por apenas</span>
                  <div className="text-6xl md:text-9xl font-headline font-black text-accent drop-shadow-sm">R$ 29,90</div>
                </div>
                <Button 
                  onClick={handleCheckoutRedirect}
                  size="lg" 
                  className="h-auto min-h-20 md:min-h-28 w-full md:w-[32rem] py-6 px-10 md:px-12 text-2xl md:text-4xl font-black bg-accent text-white hover:bg-accent/90 rounded-full shadow-[0_20px_60px_rgba(0,128,255,0.4)] transition-all hover:scale-105 active:scale-95 whitespace-normal leading-tight"
                >
                  QUERO GARANTIR MEU KIT AGORA
                </Button>
                <div className="flex justify-center">
                  <div className="flex items-center gap-2 text-success font-black text-sm md:text-lg bg-white/60 backdrop-blur-sm px-8 py-3 rounded-full shadow-sm border border-success/10">
                    <ShieldCheck className="w-5 h-5 md:w-6 md:h-6 text-success" />
                    <span>Pagamento único • 100% Seguro</span>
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
                  a: "Assim que o pagamento for confirmado, você receberá o material digital diretamente no seu e-mail e também pelo WhatsApp.\n\nAlém disso, você receberá um guia simples ensinando como imprimir os jogos corretamente para começar a usar com seu filho." 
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
        <footer className="w-full bg-accent py-16 md:py-24 px-4 text-white space-y-12">
           <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-4">
              <div className="relative w-20 h-20 md:w-24 md:h-24">
                {logoImg ? (
                  <Image 
                    src={logoImg}
                    alt="Logo Kit Divina Diversão"
                    fill
                    className="object-contain"
                  />
                ) : null}
              </div>
              <div className="space-y-2">
                <p className="font-black text-white font-headline text-4xl md:text-5xl">Kit Divina Diversão</p>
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
