
"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  CheckCircle2, 
  ChevronRight, 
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
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose
} from "@/components/ui/dialog";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

// Types
type Step = 'intro' | 'q1' | 'q2' | 'q3' | 'q4' | 'q5' | 'processing' | 'result' | 'final-q' | 'final-processing' | 'sales-page';

interface QuizState {
  currentStep: Step;
  answers: Record<string, string>;
  finalChoice?: string;
}

// Event Logger
const logEvent = (name: string, data?: any) => {
  console.log(`[Event: ${name}]`, data || '');
};

export default function SPA() {
  const [state, setState] = useState<QuizState>({
    currentStep: 'intro',
    answers: {},
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [isFinalProcessing, setIsFinalProcessing] = useState(false);
  const [finalProcessingDone, setFinalProcessingDone] = useState(false);
  const [checks, setChecks] = useState([false, false, false]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  
  const salesPageRef = useRef<HTMLDivElement>(null);
  const offerRef = useRef<HTMLDivElement>(null);

  // Hydration fix - Always restart to intro on refresh
  useEffect(() => {
    setIsMounted(true);
    setState({ currentStep: 'intro', answers: {} });
  }, []);

  const updateStep = (next: Step) => {
    setState(prev => ({ ...prev, currentStep: next }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Log step views
    if (next === 'q1') logEvent('start_quiz');
    if (next === 'result') logEvent('view_result');
    if (next === 'sales-page') logEvent('view_sales_page');

    if (next === 'final-processing') {
      startFinalProcessing();
    }
  };

  const saveAnswer = (questionKey: string, value: string, nextStep: Step) => {
    logEvent(`answer_${questionKey}`, { value });
    setState(prev => ({
      ...prev,
      answers: { ...prev.answers, [questionKey]: value },
      currentStep: nextStep
    }));

    if (nextStep === 'processing') {
      startProcessing();
    }
  };

  const startProcessing = () => {
    setIsProcessing(true);
    setChecks([false, false, false]);
    setTimeout(() => setChecks(prev => [true, prev[1], prev[2]]), 800);
    setTimeout(() => setChecks(prev => [prev[0], true, prev[2]]), 1600);
    setTimeout(() => {
      setChecks(prev => [prev[0], prev[1], true]);
      setTimeout(() => {
        updateStep('result');
        setIsProcessing(false);
      }, 600);
    }, 2400);
  };

  const startFinalProcessing = () => {
    setIsFinalProcessing(true);
    setFinalProcessingDone(false);
    setTimeout(() => {
      setFinalProcessingDone(true);
      setTimeout(() => {
        updateStep('sales-page');
        setIsFinalProcessing(false);
      }, 1000);
    }, 3000);
  };

  const restart = () => {
    const newState: QuizState = { currentStep: 'intro', answers: {} };
    setState(newState);
    logEvent('restart_quiz');
  };

  const scrollToOffer = () => {
    logEvent('click_cta_scroll_offer');
    offerRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const openCheckout = () => {
    logEvent('open_checkout_modal');
    setIsCheckoutOpen(true);
  };

  const currentProgress = () => {
    const steps: Step[] = ['q1', 'q2', 'q3', 'q4', 'q5'];
    const idx = steps.indexOf(state.currentStep);
    if (idx === -1) return 0;
    return ((idx + 1) / steps.length) * 100;
  };

  if (!isMounted) return null;

  const logoImg = PlaceHolderImages.find(img => img.id === 'logo-imgur')?.imageUrl || '';
  const isSalesPage = state.currentStep === 'sales-page';

  // Vitrine Images
  const vitrineImages = PlaceHolderImages.filter(img => img.id.startsWith('vitrine-'));
  
  // Bonus Images
  const bonus1Img = PlaceHolderImages.find(img => img.id === 'bonus-1')?.imageUrl || '';
  const bonus2Img = PlaceHolderImages.find(img => img.id === 'bonus-2')?.imageUrl || '';
  const bonus3Img = PlaceHolderImages.find(img => img.id === 'bonus-3')?.imageUrl || '';
  const offerDisplayImg = PlaceHolderImages.find(img => img.id === 'offer-display')?.imageUrl || '';
  const guaranteeBadgeImg = PlaceHolderImages.find(img => img.id === 'guarantee-badge')?.imageUrl || '';
  const testimonialsImg = PlaceHolderImages.find(img => img.id === 'testimonials-full')?.imageUrl || '';

  // Online Games Bonus Images
  const onlineGames = [
    { id: 'online-game-1', title: 'A Criação de Deus', desc: 'Aprenda sobre os 7 dias da criação' },
    { id: 'online-game-2', title: 'Caim e Abel', desc: 'A importância de um coração puro' },
    { id: 'online-game-3', title: 'Noé e a Arca', desc: 'Fé e obediência a Deus' },
    { id: 'online-game-4', title: 'Abraão', desc: 'O pai da fé e suas promessas' },
    { id: 'online-game-5', title: 'Esaú e Jacó', desc: 'Escolhas e consequências' },
    { id: 'online-game-6', title: 'José do Egito', desc: 'De escravo a governador' },
  ].map(game => ({
    ...game,
    imageUrl: PlaceHolderImages.find(img => img.id === game.id)?.imageUrl || ''
  }));

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Fixed Progress Bar (Quiz Only) */}
      {['q1', 'q2', 'q3', 'q4', 'q5'].includes(state.currentStep) && (
        <div className="fixed top-0 left-0 w-full z-50 h-2 bg-white/50 backdrop-blur-sm">
          <div 
            className="progress-bar-inner h-full bg-accent transition-all duration-500 ease-out rounded-full shadow-[0_0_10px_rgba(0,128,255,0.5)]" 
            style={{ width: `${currentProgress()}%` }}
          />
        </div>
      )}

      {/* Main Content Container */}
      <main className={cn(
        "flex-1 w-full mx-auto flex flex-col items-center",
        isSalesPage ? "max-w-none" : "max-w-4xl px-4 pt-4 pb-12"
      )}>
        
        {state.currentStep === 'intro' && (
          <div className="step-transition text-center space-y-6 md:space-y-8 pt-0 pb-10 w-full">
             <div className="space-y-4 md:space-y-6">
                {/* Logo Section */}
                <div className="flex justify-center mb-0 mt-0">
                  <div className="relative w-20 h-20 md:w-24 md:h-24">
                    <Image 
                      src={logoImg}
                      alt="Logo Divina Diversão"
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>
                </div>

                <h1 className="text-3xl md:text-6xl font-headline font-black text-foreground leading-tight px-2 mt-0">
                  Transforme histórias da Bíblia em momentos <span className="text-accent underline decoration-primary decoration-8 underline-offset-4">especiais</span> que seu filho vai lembrar <span className="text-accent underline decoration-primary decoration-8 underline-offset-4">para sempre!</span>
                </h1>
                <p className="text-lg md:text-2xl text-foreground/90 font-bold max-w-2xl mx-auto px-4">
                  30 jogos bíblicos interativos e prontos para imprimir que ensinam a Palavra de forma divertida em família.
                </p>

                {/* Vturb Video Player */}
                <div className="flex justify-center w-full pt-4">
                  <div 
                    className="w-full max-w-[400px]"
                    dangerouslySetInnerHTML={{
                      __html: `
                        <script type="text/javascript"> var s=document.createElement("script"); s.src="https://scripts.converteai.net/lib/js/smartplayer-wc/v4/sdk.js", s.async=!0,document.head.appendChild(s); </script> 
                        <div id="ifr_69a9bdfe6975d631dcdff295_wrapper" style="margin: 0 auto; width: 100%; max-width: 400px;"> 
                          <div style="position: relative; padding: 133.33333333333331% 0 0 0;" id="ifr_69a9bdfe6975d631dcdff295_aspect"> 
                            <iframe frameborder="0" allowfullscreen src="about:blank" id="ifr_69a9bdfe6975d631dcdff295" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;" referrerpolicy="origin" onload=" this.onload=null, this.src='https://scripts.converteai.net/15c55340-cc1a-4abb-9c8a-da5918cd9642/players/69a9bdfe6975d631dcdff295/v4/embed.html' +(location.search||'?') +'&vl=' +encodeURIComponent(location.href)"></iframe> 
                          </div> 
                        </div>
                      `
                    }}
                  />
                </div>
             </div>
             
             <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-xl border border-primary/10 max-w-md mx-auto space-y-4">
                <div className="flex items-center gap-4 text-left">
                  <div className="bg-secondary/20 p-2 rounded-xl"><Users className="w-6 h-6 text-secondary" /></div>
                  <span className="font-bold text-foreground text-base md:text-lg">Ideal para crianças de 4 a 12 anos</span>
                </div>
                <div className="flex items-center gap-4 text-left">
                   <div className="bg-secondary/20 p-2 rounded-xl"><Gamepad2 className="w-6 h-6 text-secondary" /></div>
                   <span className="font-bold text-foreground text-base md:text-lg">Atividades simples e envolventes</span>
                </div>
                <div className="flex items-center gap-4 text-left">
                   <div className="bg-secondary/20 p-2 rounded-xl"><Heart className="w-6 h-6 text-secondary" /></div>
                   <span className="font-bold text-foreground text-base md:text-lg">Perfeito para momentos em família</span>
                </div>
             </div>

             <div className="space-y-4 pt-4">
                <Button 
                  onClick={() => updateStep('q1')}
                  size="lg" 
                  className="h-16 md:h-20 w-full md:w-auto px-16 text-xl md:text-2xl font-bold bg-accent text-white hover:bg-accent/90 rounded-full shadow-[0_10px_30px_rgba(0,128,255,0.3)] transition-all active:scale-95"
                >
                  Começar <ArrowRight className="ml-2 w-6 h-6 md:w-8 md:h-8" />
                </Button>
                <p className="text-sm md:text-base text-muted-foreground font-bold">Leva menos de 1 minuto</p>
             </div>
          </div>
        )}

        {/* QUIZ SCREENS */}
        {['q1', 'q2', 'q3', 'q4', 'q5'].includes(state.currentStep) && (
          <QuizQuestion 
            title={
              state.currentStep === 'q1' ? "Qual a idade do seu filho?" :
              state.currentStep === 'q2' ? "Quanto tempo por dia seu filho costuma passar no celular, tablet ou TV?" :
              state.currentStep === 'q3' ? "Seu filho demonstra interesse em ouvir histórias da Bíblia?" :
              state.currentStep === 'q4' ? "Qual é o maior desafio ao ensinar a Bíblia para seu filho?" :
              "Como você gostaria que seu filho aprendesse as histórias da Bíblia?"
            }
            options={
              state.currentStep === 'q1' ? ["3 a 5 anos", "6 a 8 anos", "9 a 12 anos", "Mais de 12 anos"] :
              state.currentStep === 'q2' ? ["Quase não usa", "Até 1 hora por dia", "Entre 1 e 3 horas", "Mais de 3 horas"] :
              state.currentStep === 'q3' ? ["Sim, ele gosta bastante", "Às vezes se interessa", "Perde o interesse rápido", "Ainda não tem muito interesse"] :
              state.currentStep === 'q4' ? ["Ele se distrai facilmente", "Não sei como tornar o momento mais interessante", "Falta ideias de atividades", "Falta tempo para preparar algo"] :
              ["De forma divertida", "Participando mais das histórias", "Com atividades práticas", "Em momentos especiais em família"]
            }
            onSelect={(val) => {
              const next: Record<string, Step> = { 'q1': 'q2', 'q2': 'q3', 'q3': 'q4', 'q4': 'q5', 'q5': 'processing' };
              setTimeout(() => {
                const n = next[state.currentStep];
                saveAnswer(state.currentStep, val, n);
              }, 300);
            }}
            stepNum={['q1', 'q2', 'q3', 'q4', 'q5'].indexOf(state.currentStep) + 1}
            totalSteps={5}
            logoUrl={logoImg}
            onRestart={restart}
          />
        )}

        {/* PROCESSING SCREEN */}
        {state.currentStep === 'processing' && (
          <div className="step-transition text-center space-y-10 w-full max-w-md py-10">
             <div className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-headline font-black text-foreground">Analisando suas respostas...</h2>
               <div className="relative h-4 bg-white/50 rounded-full overflow-hidden shadow-inner">
                 <div className="h-full bg-accent animate-[progress_3s_linear_forwards] rounded-full" style={{ width: '100%' }} />
               </div>
             </div>
             <div className="space-y-6 text-left">
               {[
                 "Entendendo como seu filho aprende melhor",
                 "Selecionando atividades ideais para a idade dele",
                 "Preparando uma forma divertida de aprender a Bíblia"
               ].map((text, i) => (
                 <div key={i} className="flex items-center gap-4 animate-fade-in" style={{ animationDelay: `${i * 800}ms`, opacity: checks[i] ? 1 : 0.3 }}>
                   <div className={`p-1.5 rounded-full ${checks[i] ? 'bg-success/20 text-success' : 'bg-muted text-muted-foreground'}`}>
                      <CheckCircle2 className="w-7 h-7" />
                   </div>
                   <p className="font-bold text-foreground text-base md:text-lg">{text}</p>
                 </div>
               ))}
             </div>
          </div>
        )}

        {/* RESULT SCREEN */}
        {state.currentStep === 'result' && (
          <div className="step-transition w-full space-y-8 py-6 max-w-3xl mx-auto">
             <div className="text-center space-y-6">
                {/* Logo Section */}
                <div className="flex justify-center mb-0">
                  <div className="relative w-20 h-20 md:w-24 md:h-24">
                    <Image 
                      src={logoImg}
                      alt="Logo Divina Diversão"
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>
                </div>

                <h2 className="text-3xl md:text-5xl font-headline font-black leading-tight text-foreground px-4">
                   Encontramos uma forma simples e divertida de envolver seu filho com a Bíblia!
                </h2>
                <div className="space-y-4">
                  <p className="text-lg md:text-xl text-foreground/90 max-w-2xl mx-auto font-bold px-4">
                    Com base nas suas respostas, atividades interativas podem tornar o aprendizado das histórias da Bíblia muito mais divertido e interessante para ele.
                  </p>
                  
                  {/* Compatibility Indicator */}
                  <div className="flex justify-center py-2">
                    <div className="bg-accent/10 border-2 border-accent/20 px-8 py-4 rounded-full flex items-center gap-4 shadow-sm group hover:scale-105 transition-transform cursor-default">
                      <div className="bg-accent p-2 rounded-full">
                        <Zap className="w-5 h-5 text-white fill-white" />
                      </div>
                      <span className="text-accent font-black text-lg md:text-xl">
                        92% compatível com aprendizado interativo
                      </span>
                    </div>
                  </div>
                </div>
             </div>

             <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
               <CardContent className="p-8 md:p-16 space-y-12">
                  <div className="space-y-6 text-center border-b border-primary/10 pb-12">
                    <p className="text-xl md:text-3xl font-black text-foreground leading-tight">
                      Crianças aprendem muito mais quando participam das histórias, em vez de apenas ouvir.
                    </p>
                    <p className="text-lg md:text-xl text-foreground/80 font-bold leading-relaxed">
                      Quando o aprendizado vira algo interativo e divertido, o interesse aumenta naturalmente.
                    </p>
                    <p className="text-lg md:text-2xl font-black text-accent">
                      Por isso muitos pais estão usando jogos bíblicos interativos para transformar momentos simples em experiências especiais de fé em família.
                    </p>
                  </div>

                  {/* Antes e Depois Section */}
                  <div className="space-y-10">
                    <div className="text-center">
                      <h3 className="text-2xl md:text-4xl font-headline font-black text-foreground">A mudança que você vai sentir</h3>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                      {/* Antes Column */}
                      <div className="bg-destructive/5 p-8 md:p-10 rounded-[2.5rem] space-y-8 border-2 border-destructive/20 shadow-sm relative overflow-hidden text-center">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-destructive/10 rounded-bl-full -mr-12 -mt-12" />
                        <div className="text-center space-y-3">
                          <div className="bg-destructive/10 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-2 shadow-inner">
                            <X className="w-8 h-8 text-destructive" />
                          </div>
                          <h4 className="text-2xl md:text-3xl font-headline font-black text-destructive tracking-wide uppercase">Antes</h4>
                        </div>
                        <ul className="space-y-6 text-left inline-block">
                          {[
                            "Crianças grudadas no celular",
                            "Pai ou mãe sem ideias do que fazer",
                            "A Bíblia parece algo chato para os filhos",
                            "Sensação de culpa por não ensinar mais sobre Deus"
                          ].map((item, i) => (
                            <li key={i} className="flex items-start gap-4 text-muted-foreground font-bold text-base md:text-lg leading-snug">
                              <X className="w-6 h-6 shrink-0 mt-0.5 text-destructive/50" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Depois Column - Verde Suave */}
                      <div className="bg-secondary/10 p-8 md:p-10 rounded-[2.5rem] space-y-8 border-2 border-secondary/20 shadow-lg relative overflow-hidden text-center">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rounded-bl-full -mr-12 -mt-12" />
                        <div className="text-center space-y-3">
                          <div className="bg-white w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-2 shadow-inner">
                            <Check className="w-8 h-8 text-secondary" />
                          </div>
                          <h4 className="text-2xl md:text-3xl font-headline font-black text-foreground tracking-wide uppercase">Depois</h4>
                        </div>
                        <ul className="space-y-6 text-left inline-block">
                          {[
                            "Família reunida aprendendo e brincando juntos",
                            "É só imprimir, abrir e começar",
                            "As histórias da Bíblia viram momentos divertidos",
                            "Diversão garantida, união familiar e muita vontade de aprender sobre Deus."
                          ].map((item, i) => (
                            <li key={i} className="flex items-start gap-4 text-foreground font-black text-base md:text-lg leading-snug">
                              <div className="bg-white rounded-full p-1.5 mt-0.5 shadow-sm text-secondary">
                                <Check className="w-5 h-5" />
                              </div>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Reforço de Autoridade - Verde Suave */}
                  <div className="bg-secondary/10 text-foreground p-10 md:p-14 rounded-[3rem] space-y-6 text-center shadow-inner border-2 border-secondary/10 relative">
                    <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 text-secondary shadow-xl">
                      <Zap className="w-10 h-10 fill-secondary" />
                    </div>
                    <div className="space-y-4">
                      <p className="text-xl md:text-3xl font-black leading-tight">
                        Esse tipo de atividade funciona porque as crianças aprendem melhor brincando.
                      </p>
                      <p className="text-lg md:text-2xl font-black tracking-tight opacity-90">
                        Quando elas participam da história, o aprendizado acontece de forma natural.
                      </p>
                    </div>
                  </div>

                  <div className="text-center pt-8">
                    <Button 
                      onClick={() => updateStep('final-q')}
                      size="lg" 
                      className="h-16 md:h-24 w-full md:w-auto px-20 text-xl md:text-3xl font-black bg-accent text-white hover:bg-accent/90 rounded-full shadow-[0_15px_50px_rgba(0,128,255,0.4)] animate-pulse-cta"
                    >
                      Continuar <ArrowRight className="ml-3 w-7 h-7 md:w-10 md:h-10" />
                    </Button>
                  </div>
               </CardContent>
             </Card>
          </div>
        )}

        {/* FINAL QUESTION */}
        {state.currentStep === 'final-q' && (
          <div className="step-transition text-center space-y-10 w-full max-2xl py-10">
             {/* Logo Section */}
             <div className="flex justify-center mb-0">
               <div className="relative w-24 h-24 md:w-32 md:h-32">
                 <Image 
                   src={logoImg}
                   alt="Logo Divina Diversão"
                   fill
                   className="object-contain"
                   priority
                 />
               </div>
             </div>

             <h2 className="text-2xl md:text-5xl font-headline font-black leading-tight px-4 text-foreground">
               Você gostaria de ter acesso aos 30 jogos bíblicos interativos e prontos para imprimir para viver esses momentos com seu filho em casa?
             </h2>
             <div className="grid gap-6 max-w-lg mx-auto w-full px-4">
               <button 
                onClick={() => { logEvent('final_question_choice_a'); updateStep('final-processing'); }}
                className="option-button group !bg-accent !border-accent !p-6 md:!p-8 shadow-2xl active:scale-[0.98] transition-all"
               >
                 <span className="flex-1 font-black text-white text-xl md:text-2xl text-center">Sim, quero os jogos bíblicos</span>
                 <div className="p-3 rounded-full bg-white text-accent group-hover:translate-x-2 transition-transform shadow-md ml-4">
                   <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
                 </div>
               </button>
               <button 
                onClick={() => { logEvent('final_question_choice_b'); updateStep('final-processing'); }}
                className="option-button group border-2 border-primary/20 hover:border-accent text-lg md:text-xl bg-white !p-6 md:!p-8"
               >
                 <span className="flex-1 font-black text-foreground">Claro, quero ver como funciona</span>
                 <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:bg-accent group-hover:text-white transition-all">
                   <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
                 </div>
               </button>
             </div>
          </div>
        )}

        {/* FINAL PROCESSING SCREEN */}
        {state.currentStep === 'final-processing' && (
          <div className="step-transition text-center px-4 py-12 space-y-10 w-full max-md">
             <div className="space-y-8">
                <div className="flex justify-center">
                  {finalProcessingDone ? (
                    <div className="bg-success/10 p-6 rounded-full text-success animate-in zoom-in duration-500 shadow-lg">
                      <CheckCircle2 className="w-20 h-20" />
                    </div>
                  ) : (
                    <div className="p-6 rounded-full bg-accent/10 text-accent animate-spin duration-[3000ms] shadow-inner">
                      <Loader2 className="w-20 h-20" />
                    </div>
                  )}
                </div>
                <h2 className="text-3xl md:text-5xl font-headline font-black text-foreground">
                  {finalProcessingDone ? "Pronto!" : "Preparando seus jogos bíblicos..."}
                </h2>
                <div className="relative h-6 bg-white/50 rounded-full overflow-hidden shadow-2xl">
                  <div 
                    className="h-full bg-accent animate-[progress_3s_linear_forwards] rounded-full shadow-[0_0_20px_rgba(0,128,255,0.5)]" 
                    style={{ width: '100%' }}
                  />
                </div>
             </div>
             <p className="text-lg md:text-xl text-muted-foreground font-black animate-pulse">
                {finalProcessingDone ? "Redirecionando você..." : "Aguarde só um instante..."}
             </p>
          </div>
        )}

        {/* SALES PAGE */}
        {state.currentStep === 'sales-page' && (
          <div className="step-transition w-full" ref={salesPageRef}>
            
            {/* HERO SECTION WITH GRADIENT */}
            <section className="bg-gradient-to-b from-accent/15 via-accent/5 to-white pt-8 pb-16 md:pt-12 md:pb-24 px-4">
               <div className="max-w-5xl mx-auto text-center space-y-8 md:space-y-12">
                  <div className="flex justify-center mb-0 mt-0">
                    <div className="relative w-24 h-24 md:w-32 md:h-32">
                      <Image 
                        src={logoImg}
                        alt="Logo Divina Diversão"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <h1 className="text-4xl md:text-7xl font-headline font-black leading-tight text-foreground">
                    Transforme as Histórias da Bíblia em <span className="text-accent underline decoration-primary decoration-8 underline-offset-4">Momentos Inesquecíveis</span> com Seu Filho
                  </h1>
                  <p className="text-xl md:text-3xl text-foreground/90 font-bold max-w-4xl mx-auto leading-relaxed">
                    Veja abaixo alguns dos jogos na prática 👇
                  </p>
                  
                  {/* Vturb Video Player */}
                  <div className="flex justify-center w-full">
                    <div 
                      className="w-full max-w-[400px]"
                      dangerouslySetInnerHTML={{
                        __html: `
                          <script type="text/javascript"> var s=document.createElement("script"); s.src="https://scripts.converteai.net/lib/js/smartplayer-wc/v4/sdk.js", s.async=!0,document.head.appendChild(s); </script> 
                          <div id="ifr_69a9bdfe6975d631dcdff295_wrapper" style="margin: 0 auto; width: 100%; max-width: 400px;"> 
                            <div style="position: relative; padding: 133.33333333333331% 0 0 0;" id="ifr_69a9bdfe6975d631dcdff295_aspect"> 
                              <iframe frameborder="0" allowfullscreen src="about:blank" id="ifr_69a9bdfe6975d631dcdff295" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;" referrerpolicy="origin" onload=" this.onload=null, this.src='https://scripts.converteai.net/15c55340-cc1a-4abb-9c8a-da5918cd9642/players/69a9bdfe6975d631dcdff295/v4/embed.html' +(location.search||'?') +'&vl=' +encodeURIComponent(location.href)"></iframe> 
                            </div> 
                          </div>
                        `
                      }}
                    />
                  </div>
               </div>
            </section>

            {/* WHAT YOU GET - WHITE BACKGROUND */}
            <section className="bg-white py-16 md:py-24 px-4">
               <div className="max-w-6xl mx-auto space-y-12 md:space-y-20">
                  <div className="text-center space-y-6">
                    <h2 className="text-3xl md:text-6xl font-headline font-black text-foreground px-4">São +30 jogos prontos para imprimir e jogar com toda a família</h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 px-4">
                    {/* Category: Cartas e Cartelas */}
                    <div className="bg-primary/5 p-10 rounded-[3rem] border-2 border-primary/10 shadow-xl space-y-6 hover:translate-y-[-5px] transition-transform">
                      <div className="flex items-center gap-4">
                        <div className="bg-primary text-white p-4 rounded-2xl shadow-lg">
                          <Layers className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl md:text-3xl font-headline font-black text-foreground">Cartas e Cartelas</h3>
                      </div>
                      <ul className="space-y-4">
                        {["Super Trunfo — Livros da Bíblia", "UNO da Fé", "Mico da Fé"].map((item, i) => (
                          <li key={i} className="flex items-center gap-3 font-bold text-lg text-foreground/80">
                            <div className="w-2 h-2 bg-primary rounded-full shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Category: Jogos de Tabuleiro */}
                    <div className="bg-secondary/5 p-10 rounded-[3rem] border-2 border-secondary/10 shadow-xl space-y-6 hover:translate-y-[-5px] transition-transform">
                      <div className="flex items-center gap-4">
                        <div className="bg-secondary text-white p-4 rounded-2xl shadow-lg">
                          <LayoutGrid className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl md:text-3xl font-headline font-black text-foreground">Jogos de Tabuleiro</h3>
                      </div>
                      <ul className="space-y-4">
                        {["Dominó Bíblico", "Bingo Bíblico", "Bingo de Jesus"].map((item, i) => (
                          <li key={i} className="flex items-center gap-3 font-bold text-lg text-foreground/80">
                            <div className="w-2 h-2 bg-secondary rounded-full shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Category: Memória e Associação */}
                    <div className="bg-accent/5 p-10 rounded-[3rem] border-2 border-accent/10 shadow-xl space-y-6 hover:translate-y-[-5px] transition-transform">
                      <div className="flex items-center gap-4">
                        <div className="bg-accent text-white p-4 rounded-2xl shadow-lg">
                          <Brain className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl md:text-3xl font-headline font-black text-foreground">Memória e Associação</h3>
                      </div>
                      <ul className="space-y-4">
                        {["Jogo da Memória Bíblica", "Encontre as Cenas", "3 Pistas"].map((item, i) => (
                          <li key={i} className="flex items-center gap-3 font-bold text-lg text-foreground/80">
                            <div className="w-2 h-2 bg-accent rounded-full shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Category: Quizzes e Desafios */}
                    <div className="bg-success/5 p-10 rounded-[3rem] border-2 border-success/10 shadow-xl space-y-6 hover:translate-y-[-5px] transition-transform">
                      <div className="flex items-center gap-4">
                        <div className="bg-success text-white p-4 rounded-2xl shadow-lg">
                          <Trophy className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl md:text-3xl font-headline font-black text-foreground">Quizzes e Desafios</h3>
                      </div>
                      <ul className="space-y-4">
                        {["Quiz Bíblico", "Quem Sou Eu?", "Verdade ou Mentira"].map((item, i) => (
                          <li key={i} className="flex items-center gap-3 font-bold text-lg text-foreground/80">
                            <div className="w-2 h-2 bg-success rounded-full shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="text-center pt-8 space-y-8">
                    <p className="text-2xl md:text-4xl font-headline font-black text-accent animate-bounce">
                      +15 jogos adicionais e muita diversão!
                    </p>
                    
                    {/* Image Showcase (Marquee) */}
                    <div className="relative w-full overflow-hidden py-4">
                      <div className="animate-marquee flex items-center gap-6">
                        {[...vitrineImages, ...vitrineImages].map((img, i) => (
                          <div key={`${img.id}-${i}`} className="relative w-64 h-80 md:w-80 md:h-[28rem] rounded-[2rem] overflow-hidden shadow-xl border-4 border-white shrink-0 group hover:scale-105 transition-transform cursor-default">
                             <Image 
                               src={img.imageUrl}
                               alt={img.description}
                               fill
                               className="object-cover"
                               sizes="(max-width: 768px) 256px, 320px"
                             />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
               </div>
            </section>

            {/* HOW IT WORKS - BACKGROUND COLOR */}
            <section className="bg-background py-16 md:py-24 px-4">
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
                          <p className="text-foreground/70 text-lg md:text-xl font-bold scholar-line-relaxed">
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
               </div>
            </section>

            {/* BENEFITS - WHITE BACKGROUND */}
            <section className="bg-white py-16 md:py-24 px-4">
               <div className="max-w-6xl mx-auto space-y-12 md:space-y-20">
                  <h2 className="text-3xl md:text-6xl font-headline font-black text-center text-foreground px-4">O Kit Divina Diversão foi criado exatamente para:</h2>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <ul className="space-y-6 md:space-y-8">
                      {[
                        "Tornar o aprendizado da Bíblia mais interessante",
                        "Criar momentos especiais em família",
                        "Ajudar seu filho a memorizar histórias e personagens",
                        "Diminuir drasticamente o tempo de tela",
                        "Ensinar valores cristãos de forma leve e natural"
                      ].map((benefit, i) => (
                        <li key={i} className="flex items-center gap-6 bg-background p-6 md:p-8 rounded-[2rem] shadow-lg border-l-8 border-secondary group hover:translate-x-4 transition-all">
                          <div className="bg-secondary/20 p-2 rounded-full group-hover:bg-secondary group-hover:text-white transition-all">
                            <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8" />
                          </div>
                          <span className="font-black text-lg md:text-2xl text-foreground/90">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="bg-secondary/10 text-foreground p-10 md:p-16 rounded-[3rem] space-y-8 shadow-xl border-2 border-secondary/10 rotate-2">
                      <div className="space-y-8">
                        <div className="flex gap-6">
                          <div className="bg-destructive/10 p-3 rounded-2xl h-fit shadow-inner text-destructive"><X className="w-8 h-8" /></div>
                          <div className="space-y-2">
                            <span className="block font-black opacity-60 uppercase text-sm tracking-widest">Antes</span>
                            <p className="font-bold text-lg md:text-2xl leading-tight">Filhos distraídos, tédio e falta de conexão com a Palavra.</p>
                          </div>
                        </div>
                        <div className="flex gap-6">
                          <div className="bg-success/10 p-3 rounded-2xl h-fit shadow-inner text-success"><CheckCircle2 className="w-8 h-8" /></div>
                          <div className="space-y-2">
                            <span className="block font-black opacity-60 uppercase text-sm tracking-widest">Depois</span>
                            <p className="font-bold text-lg md:text-2xl leading-tight">Diversão garantida, união familiar e muita vontade de aprender sobre Deus.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
               </div>
            </section>

            {/* TESTIMONIALS - BACKGROUND COLOR */}
            <section className="bg-background py-16 md:py-24 px-4 text-center">
               <div className="max-w-6xl mx-auto space-y-12 md:space-y-16 text-center">
                  <h2 className="text-3xl md:text-6xl font-headline font-black text-center text-foreground px-4">Quem comprou, amou:</h2>
                  <div className="max-w-5xl mx-auto">
                    <div className="relative w-full rounded-[3rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
                      <Image 
                        src={testimonialsImg}
                        alt="Depoimentos de clientes"
                        width={1200}
                        height={800}
                        className="w-full h-auto"
                        priority
                      />
                    </div>
                  </div>
               </div>
            </section>

            {/* BONUS - WHITE BACKGROUND */}
            <section className="bg-white py-16 md:py-24 px-4">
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
                             <Image 
                               src={bonus.img}
                               alt={bonus.title}
                               fill
                               className="object-cover"
                               sizes="(max-width: 768px) 100vw, 33vw"
                             />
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
                      <p className="text-xl md:text-3xl font-black text-destructive animate-pulse">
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
                            <Image 
                              src={game.imageUrl}
                              alt={game.title}
                              fill
                              className="object-cover transition-transform group-hover:scale-110 duration-500"
                            />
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

            {/* OFFER BOX - BACKGROUND COLOR TO SEPARATE FROM BONUS */}
            <section id="offer" ref={offerRef} className="bg-background py-16 md:py-24 px-4">
               <div className="max-w-4xl mx-auto bg-primary/10 rounded-[3rem] md:rounded-[5rem] p-8 md:p-20 border-8 border-primary space-y-10 md:space-y-16 text-center relative overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.1)]">
                  <div className="absolute top-0 right-0 w-40 h-40 md:w-60 md:h-60 bg-primary/20 rounded-bl-full -mr-20 -mt-20" />
                  
                  <div className="space-y-4 md:space-y-6 relative z-10 text-center">
                    <h2 className="text-3xl md:text-7xl font-headline font-black leading-tight text-foreground">
                      Garanta agora seu Kit Divina Diversão
                    </h2>

                    {/* Full Image Display */}
                    <div className="relative w-full aspect-[4/3]">
                       <Image 
                         src={offerDisplayImg}
                         alt="Kit Divina Diversão"
                         fill
                         className="object-contain"
                         priority
                         sizes="(max-width: 768px) 100vw, 1152px"
                       />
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
                      onClick={openCheckout}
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

            {/* GUARANTEE - WHITE BACKGROUND */}
            <section className="bg-white py-16 md:py-24 px-4 text-center">
              <div className="max-w-3xl mx-auto space-y-6 md:space-y-10 bg-background/50 p-12 md:p-20 rounded-[3rem] border-4 border-dashed border-primary/20 shadow-inner">
                <div className="relative w-40 h-40 md:w-48 md:h-48 mx-auto">
                  <Image 
                    src={guaranteeBadgeImg}
                    alt="Garantia de 30 Dias"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="space-y-4">
                  <h2 className="text-3xl md:text-5xl font-headline font-black text-foreground">Garantia Total de 30 dias</h2>
                  <p className="text-xl md:text-2xl text-foreground/80 font-bold px-2 leading-relaxed">
                    Se você não ficar 100% satisfeito com o material, devolvemos seu dinheiro integralmente em até 30 dias. Simples e sem burocracia.
                  </p>
                </div>
              </div>
            </section>

            {/* FAQ - BACKGROUND COLOR */}
            <section className="bg-background py-16 md:py-24 px-4">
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
            <footer className="bg-accent py-16 md:py-24 px-4 text-white space-y-12">
               <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-4">
                  <div className="relative w-20 h-20 md:w-24 md:h-24">
                    <Image 
                      src={logoImg}
                      alt="Logo Divina Diversão"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="font-black text-white font-headline text-4xl md:text-5xl">Kit Divina Diversão</p>
                    <p className="text-lg font-bold">© 2026 Todos os direitos reservados.</p>
                    <p className="text-sm font-medium opacity-80">Ensinando a Palavra de forma divertida e em família.</p>
                  </div>
               </div>

               <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 border-y border-white/10 py-12">
                  {/* Links Column */}
                  <div className="space-y-6">
                    <h4 className="text-lg font-black uppercase tracking-widest opacity-60">Links</h4>
                    <ul className="space-y-4">
                      <li><button className="text-xl md:text-2xl font-bold hover:underline">Política de Privacidade</button></li>
                      <li><button className="text-xl md:text-2xl font-bold hover:underline">Termos de Uso</button></li>
                    </ul>
                  </div>

                  {/* Support Column */}
                  <div className="space-y-6">
                    <h4 className="text-lg font-black uppercase tracking-widest opacity-60">Suporte</h4>
                    <ul className="space-y-4">
                      <li className="flex items-center gap-4 text-xl md:text-2xl font-bold">
                        <Mail className="w-6 h-6 shrink-0" />
                        <span>suporte.sabidinhokids@gmail.com</span>
                      </li>
                      <li className="flex items-center gap-4 text-xl md:text-2xl font-bold">
                        <HelpCircle className="w-6 h-6 shrink-0" />
                        <span>Resposta em até 24h</span>
                      </li>
                    </ul>
                  </div>
               </div>
            </footer>
          </div>
        )}
      </main>

      {/* Checkout Modal */}
      <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
        <DialogContent className="sm:max-w-md rounded-[3rem] p-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-accent p-8 text-center text-white font-headline font-black text-3xl">
            Quase lá!
          </div>
          <div className="p-10 space-y-8 text-center">
            <div className="bg-background p-8 rounded-[2.5rem] border-4 border-primary/20 space-y-6 shadow-inner">
              <div className="text-2xl md:text-4xl font-headline font-black text-accent">Checkout Seguro</div>
              <p className="text-foreground/60 font-bold text-lg leading-relaxed">Você está prestes a garantir os 30 Jogos Bíblicos + Bônus.</p>
              <div className="space-y-3">
                <div className="flex justify-between font-black text-xl">
                  <span>Total</span>
                  <span className="text-accent">R$ 29,90</span>
                </div>
                <div className="h-1 bg-primary/10 rounded-full" />
                <div className="flex justify-between text-sm text-muted-foreground font-black uppercase tracking-widest">
                  <span>Pagamento único</span>
                  <span className="text-success">Garantido</span>
                </div>
              </div>
            </div>
            <Button 
              onClick={() => setIsCheckoutOpen(false)}
              className="w-full h-16 text-xl font-black bg-accent text-white hover:bg-accent/90 rounded-full shadow-xl hover:scale-105 transition-transform"
            >
              Ir para Pagamento
            </Button>
            <DialogClose asChild>
              <button className="text-sm font-black text-muted-foreground hover:text-foreground transition-colors uppercase tracking-widest">Voltar</button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Subcomponents
function QuizQuestion({ 
  title, 
  options, 
  onSelect, 
  stepNum, 
  totalSteps,
  logoUrl,
  onRestart
}: { 
  title: string, 
  options: string[], 
  onSelect: (val: string) => void,
  stepNum: number,
  totalSteps: number,
  logoUrl: string,
  onRestart: () => void
}) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (option: string) => {
    setSelected(option);
    onSelect(option);
  };

  return (
    <div className="step-transition w-full max-xl space-y-8 md:space-y-12 py-4 md:py-6">
      <div className="absolute top-6 right-6 z-10">
        <button 
          onClick={onRestart}
          className="text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors bg-white/50 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm"
        >
          Recomeçar
        </button>
      </div>

      <div className="flex justify-center mb-0 mt-0">
        <div className="relative w-20 h-20 md:w-24 md:h-24">
          <Image 
            src={logoUrl}
            alt="Logo Divina Diversão"
            fill
            className="object-contain"
          />
        </div>
      </div>

      <div className="text-center space-y-4">
        <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent font-black text-xs md:text-sm uppercase tracking-[0.2em] shadow-sm">
          Pergunta {stepNum} de {totalSteps}
        </span>
        <h2 className="text-2xl md:text-4xl font-headline font-black leading-tight px-2 text-foreground">
          {title}
        </h2>
      </div>

      <div className="grid gap-4 md:gap-5 px-4 md:px-0">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(opt)}
            className={cn(
              "option-button bg-white text-base md:text-xl group !p-5 md:!p-6 shadow-lg border-2",
              selected === opt ? "!border-accent bg-accent/5 ring-4 ring-accent/10" : "border-primary/10 hover:border-accent"
            )}
          >
            <span className="flex-1 font-black text-foreground/90 group-hover:text-accent transition-colors">{opt}</span>
            <div className={cn(
              "p-2.5 rounded-full transition-all shadow-sm",
              selected === opt ? "bg-accent text-white" : "bg-primary/5 text-primary group-hover:bg-accent group-hover:text-white"
            )}>
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
