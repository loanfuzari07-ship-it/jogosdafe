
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
  Loader2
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

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Fixed Progress Bar (Quiz Only) */}
      {['q1', 'q2', 'q3', 'q4', 'q5'].includes(state.currentStep) && (
        <div className="fixed top-0 left-0 w-full z-50 h-2 bg-white/50 backdrop-blur-sm">
          <div 
            className="progress-bar-inner" 
            style={{ width: `${currentProgress()}%` }}
          />
        </div>
      )}

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 pt-4 pb-12 flex flex-col items-center">
        
        {state.currentStep === 'intro' && (
          <div className="step-transition text-center space-y-2 md:space-y-4 pt-0 pb-10 w-full">
             <div className="space-y-2 md:space-y-4">
                {/* Logo Section */}
                <div className="flex justify-center mb-0">
                  <div className="relative w-16 h-16 md:w-20 md:h-20">
                    <Image 
                      src={logoImg}
                      alt="Logo Divina Diversão"
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>
                </div>

                <h1 className="text-3xl md:text-6xl font-headline font-bold text-foreground leading-tight px-2 mt-0">
                  Transforme histórias da Bíblia em momentos que seu filho vai lembrar <span className="text-accent underline decoration-primary decoration-4 underline-offset-4">para sempre!</span>
                </h1>
                <p className="text-lg md:text-xl text-foreground/80 font-medium max-w-2xl mx-auto px-4">
                  30 jogos bíblicos interativos e prontos para imprimir que ensinam a Palavra de forma divertida em família.
                </p>

                {/* Hero Image Mockup (Clean) */}
                <div className="relative w-full aspect-[16/9] mt-1 md:mt-2">
                  <Image 
                    src={PlaceHolderImages.find(img => img.id === 'hero-imgur')?.imageUrl || ''}
                    alt="Divina Diversão - Jogos Bíblicos"
                    fill
                    className="object-contain"
                    priority
                    sizes="(max-width: 768px) 100vw, 896px"
                    data-ai-hint="biblical games"
                  />
                </div>
             </div>
             
             <div className="bg-white p-5 md:p-6 rounded-3xl shadow-xl border border-primary/10 max-w-md mx-auto space-y-3 md:space-y-4">
                <div className="flex items-center gap-3 text-left">
                  <div className="bg-secondary/20 p-1.5 rounded-lg"><Users className="w-5 h-5 text-secondary" /></div>
                  <span className="font-semibold text-foreground text-sm md:text-base">Ideal para crianças de 4 a 12 anos</span>
                </div>
                <div className="flex items-center gap-3 text-left">
                   <div className="bg-secondary/20 p-1.5 rounded-lg"><Gamepad2 className="w-5 h-5 text-secondary" /></div>
                   <span className="font-semibold text-foreground text-sm md:text-base">Atividades simples e envolventes</span>
                </div>
                <div className="flex items-center gap-3 text-left">
                   <div className="bg-secondary/20 p-1.5 rounded-lg"><Heart className="w-5 h-5 text-secondary" /></div>
                   <span className="font-semibold text-foreground text-sm md:text-base">Perfeito para momentos especiais em família</span>
                </div>
             </div>

             <div className="space-y-3 pt-2">
                <Button 
                  onClick={() => updateStep('q1')}
                  size="lg" 
                  className="h-14 md:h-16 w-full md:w-auto px-12 text-lg md:text-xl font-bold bg-accent text-white hover:bg-accent/90 rounded-full shadow-lg hover:shadow-xl transition-all active:scale-95"
                >
                  Começar <ArrowRight className="ml-2 w-5 h-5 md:w-6 md:h-6" />
                </Button>
                <p className="text-xs md:text-sm text-muted-foreground font-medium">Leva menos de 1 minuto</p>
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
              saveAnswer(state.currentStep, val, next[state.currentStep]);
            }}
            stepNum={['q1', 'q2', 'q3', 'q4', 'q5'].indexOf(state.currentStep) + 1}
            totalSteps={5}
            logoUrl={logoImg}
            onRestart={restart}
          />
        )}

        {/* PROCESSING SCREEN */}
        {state.currentStep === 'processing' && (
          <div className="step-transition w-full max-w-md py-10 space-y-10 text-center">
             <div className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-headline font-bold text-foreground">Analisando suas respostas...</h2>
               <div className="relative h-4 bg-white/50 rounded-full overflow-hidden">
                 <div className="h-full bg-accent animate-[progress_3s_linear_forwards]" style={{ width: '100%' }} />
               </div>
             </div>
             <div className="space-y-6 text-left">
               {[
                 "Entendendo como seu filho aprende melhor",
                 "Selecionando atividades ideais para a idade dele",
                 "Preparando uma forma divertida de aprender a Bíblia"
               ].map((text, i) => (
                 <div key={i} className="flex items-center gap-4 animate-fade-in" style={{ animationDelay: `${i * 800}ms`, opacity: checks[i] ? 1 : 0.3 }}>
                   <div className={`p-1 rounded-full ${checks[i] ? 'bg-success/20 text-success' : 'bg-muted text-muted-foreground'}`}>
                      <CheckCircle2 className="w-6 h-6" />
                   </div>
                   <p className="font-semibold text-foreground text-sm md:text-base">{text}</p>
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
                  <div className="relative w-16 h-16 md:w-20 md:h-20">
                    <Image 
                      src={logoImg}
                      alt="Logo Divina Diversão"
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>
                </div>

                <h2 className="text-3xl md:text-5xl font-headline font-bold leading-tight text-foreground px-4">
                   Encontramos uma forma simples de envolver seu filho com a Bíblia!
                </h2>
                <div className="space-y-4">
                  <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto font-medium px-4">
                    Com base nas suas respostas, atividades interativas podem tornar o aprendizado das histórias da Bíblia muito mais divertido e interessante para ele.
                  </p>
                  
                  {/* Compatibility Indicator */}
                  <div className="flex justify-center py-2">
                    <div className="bg-accent/10 border-2 border-accent/20 px-6 py-3 rounded-full flex items-center gap-3 shadow-sm group hover:scale-105 transition-transform cursor-default">
                      <div className="bg-accent p-1.5 rounded-full">
                        <Zap className="w-4 h-4 text-white fill-white" />
                      </div>
                      <span className="text-accent font-bold text-base md:text-lg">
                        92% compatível com aprendizado interativo
                      </span>
                    </div>
                  </div>
                </div>
             </div>

             <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white">
               <CardContent className="p-8 md:p-12 space-y-12">
                  <div className="space-y-6 text-center border-b border-primary/10 pb-10">
                    <p className="text-xl md:text-2xl font-bold text-foreground leading-relaxed">
                      Crianças aprendem muito mais quando participam das histórias, em vez de apenas ouvir.
                    </p>
                    <p className="text-lg md:text-xl text-foreground/80 font-medium leading-relaxed">
                      Quando o aprendizado vira algo interativo e divertido, o interesse aumenta naturalmente.
                    </p>
                    <p className="text-lg md:text-xl font-bold text-accent">
                      Por isso muitos pais estão usando jogos bíblicos interativos para transformar momentos simples em experiências especiais de fé em família.
                    </p>
                  </div>

                  {/* Antes e Depois Section */}
                  <div className="space-y-8">
                    <div className="text-center">
                      <h3 className="text-2xl md:text-3xl font-headline font-bold text-foreground">A mudança que você vai sentir</h3>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 md:gap-10">
                      {/* Antes Column */}
                      <div className="bg-destructive/5 p-8 rounded-[2.5rem] space-y-8 border-2 border-destructive/20 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-destructive/10 rounded-bl-full -mr-10 -mt-10" />
                        <div className="text-center space-y-2">
                          <div className="bg-destructive/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                            <AlertCircle className="w-6 h-6 text-destructive" />
                          </div>
                          <h4 className="text-2xl font-headline font-bold text-destructive tracking-wide uppercase">Antes</h4>
                        </div>
                        <ul className="space-y-5">
                          {[
                            "Crianças grudadas no celular",
                            "Pai ou mãe sem ideias do que fazer",
                            "A Bíblia parece algo chato para os filhos",
                            "Sensação de culpa por não ensinar mais sobre Deus"
                          ].map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-muted-foreground font-semibold text-sm md:text-base leading-snug">
                              <X className="w-5 h-5 shrink-0 mt-0.5 text-destructive/50" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Depois Column */}
                      <div className="bg-success/5 p-8 rounded-[2.5rem] space-y-8 border-2 border-success/20 shadow-md relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-success/10 rounded-bl-full -mr-10 -mt-10" />
                        <div className="text-center space-y-2">
                          <div className="bg-success/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                            <CheckCircle2 className="w-6 h-6 text-success" />
                          </div>
                          <h4 className="text-2xl font-headline font-bold text-success tracking-wide uppercase">Depois</h4>
                        </div>
                        <ul className="space-y-5">
                          {[
                            "Família reunida aprendendo e brincando juntos",
                            "É só imprimir, abrir e começar",
                            "As histórias da Bíblia viram momentos divertidos",
                            "Alegria de ver seu filho se aproximando de Deus"
                          ].map((item, i) => (
                            <li key={i} className="flex items-start gap-4 text-foreground font-bold text-sm md:text-base leading-snug">
                              <div className="bg-success rounded-full p-0.5 mt-0.5">
                                <CheckCircle2 className="w-4 h-4 text-white" />
                              </div>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Reforço de Autoridade */}
                  <div className="bg-accent/10 p-8 md:p-12 rounded-[2.5rem] border-2 border-accent/20 space-y-6 text-center shadow-inner">
                    <div className="bg-accent w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-2 text-white shadow-lg">
                      <Info className="w-8 h-8" />
                    </div>
                    <div className="space-y-4">
                      <p className="text-xl md:text-2xl font-bold text-foreground/90 leading-tight">
                        Esse tipo de atividade funciona porque as crianças aprendem melhor brincando.
                      </p>
                      <p className="text-lg md:text-xl font-black text-accent tracking-tight">
                        Quando elas participam da história, o aprendizado acontece de forma natural.
                      </p>
                    </div>
                  </div>

                  <div className="text-center pt-6">
                    <Button 
                      onClick={() => updateStep('final-q')}
                      size="lg" 
                      className="h-16 md:h-20 w-full md:w-auto px-16 text-xl md:text-2xl font-bold bg-accent text-white hover:bg-accent/90 rounded-full shadow-[0_10px_40px_rgba(0,128,255,0.4)] animate-pulse-cta"
                    >
                      Continuar <ArrowRight className="ml-2 w-6 h-6 md:w-8 md:h-8" />
                    </Button>
                  </div>
               </CardContent>
             </Card>
          </div>
        )}

        {/* FINAL QUESTION */}
        {state.currentStep === 'final-q' && (
          <div className="step-transition w-full max-w-2xl py-10 space-y-8 text-center">
             {/* Logo Section */}
             <div className="flex justify-center mb-0">
               <div className="relative w-16 h-16 md:w-20 md:h-20">
                 <Image 
                   src={logoImg}
                   alt="Logo Divina Diversão"
                   fill
                   className="object-contain"
                   priority
                 />
               </div>
             </div>

             <h2 className="text-2xl md:text-4xl font-headline font-bold leading-tight px-2 text-foreground">
               Você gostaria de ter acesso aos 30 jogos bíblicos interativos e prontos para imprimir para viver esses momentos com seu filho em casa?
             </h2>
             <div className="grid gap-4 max-w-lg mx-auto w-full">
               <button 
                onClick={() => { logEvent('final_question_choice_a'); updateStep('final-processing'); }}
                className="option-button group !bg-accent !border-accent shadow-xl active:scale-[0.98] transition-all"
               >
                 <span className="flex-1 font-bold text-white">Sim, quero os jogos bíblicos</span>
                 <div className="p-2 rounded-full bg-white text-accent group-hover:translate-x-1 transition-transform">
                   <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
                 </div>
               </button>
               <button 
                onClick={() => { logEvent('final_question_choice_b'); updateStep('final-processing'); }}
                className="option-button group border-2 border-primary/20 hover:border-accent text-sm md:text-lg bg-white"
               >
                 <span className="flex-1 font-bold text-foreground">Claro, quero ver como funciona</span>
                 <div className="p-2 rounded-full bg-primary/10 text-primary group-hover:bg-accent group-hover:text-white transition-all">
                   <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
                 </div>
               </button>
             </div>
          </div>
        )}

        {/* FINAL PROCESSING SCREEN */}
        {state.currentStep === 'final-processing' && (
          <div className="step-transition w-full max-w-md py-12 space-y-10 text-center">
             <div className="space-y-6">
                <div className="flex justify-center">
                  {finalProcessingDone ? (
                    <div className="bg-success/10 p-4 rounded-full text-success animate-in zoom-in duration-500">
                      <CheckCircle2 className="w-16 h-16" />
                    </div>
                  ) : (
                    <div className="p-4 rounded-full bg-accent/10 text-accent animate-spin duration-[3000ms]">
                      <Loader2 className="w-16 h-16" />
                    </div>
                  )}
                </div>
                <h2 className="text-2xl md:text-4xl font-headline font-bold text-foreground">
                  {finalProcessingDone ? "Pronto!" : "Preparando seus jogos bíblicos..."}
                </h2>
                <div className="relative h-4 bg-white/50 rounded-full overflow-hidden shadow-inner">
                  <div 
                    className={`h-full bg-accent transition-all duration-[3000ms] ease-out rounded-full shadow-[0_0_15px_rgba(0,128,255,0.4)] ${isFinalProcessing ? 'w-full' : 'w-0'}`} 
                  />
                </div>
             </div>
             <p className="text-muted-foreground font-medium animate-pulse">
                {finalProcessingDone ? "Redirecionando você..." : "Aguarde só um instante..."}
             </p>
          </div>
        )}

        {/* SALES PAGE */}
        {state.currentStep === 'sales-page' && (
          <div className="step-transition w-full" ref={salesPageRef}>
            
            {/* HERO SECTION */}
            <section className="bg-white py-12 md:py-16 px-4">
               <div className="max-w-5xl mx-auto text-center space-y-6 md:space-y-8">
                  <div className="flex justify-center mb-2">
                    <div className="relative w-14 h-14">
                      <Image 
                        src={logoImg}
                        alt="Logo Divina Diversão"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <h1 className="text-3xl md:text-7xl font-headline font-bold leading-tight">
                    Transforme histórias da Bíblia em momentos que seu filho vai lembrar <span className="text-accent">para sempre!</span>
                  </h1>
                  <p className="text-lg md:text-2xl text-foreground/80 font-medium max-w-3xl mx-auto">
                    Com 30 jogos bíblicos interativos e prontos para imprimir, você transforma o ensino da Palavra em momentos divertidos e especiais em família.
                  </p>
                  <Button 
                    onClick={scrollToOffer}
                    size="lg" 
                    className="h-14 md:h-16 w-full md:w-auto px-12 text-lg md:text-xl font-bold bg-accent text-white hover:bg-accent/90 rounded-full"
                  >
                    Quero acesso agora
                  </Button>
               </div>
            </section>

            {/* WHAT YOU GET */}
            <section className="bg-background py-12 md:py-16 px-4">
               <div className="max-w-5xl mx-auto space-y-10 md:space-y-12">
                  <div className="text-center space-y-4">
                    <h2 className="text-2xl md:text-5xl font-headline font-bold">O que você recebe</h2>
                    <p className="text-base md:text-lg text-foreground/80 font-medium max-w-2xl mx-auto">
                      Você terá 30 jogos bíblicos interativos e prontos para imprimir, feitos para ajudar crianças a aprender as histórias da Bíblia de forma leve e divertida.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {[
                      { icon: <Printer />, title: "Prontos para imprimir" },
                      { icon: <CheckCircle2 />, title: "Fáceis de aplicar" },
                      { icon: <Users />, title: "Feitos para crianças" },
                      { icon: <Heart />, title: "Perfeitos em família" }
                    ].map((item, i) => (
                      <div key={i} className="bg-white p-5 md:p-6 rounded-3xl shadow-sm border border-primary/10 text-center space-y-2 md:space-y-3">
                         <div className="text-secondary w-10 h-10 md:w-12 md:h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center">
                           {React.cloneElement(item.icon as React.ReactElement, { className: "w-5 h-5 md:w-6 md:h-6" })}
                         </div>
                         <h4 className="font-bold text-foreground text-sm md:text-base">{item.title}</h4>
                      </div>
                    ))}
                  </div>
               </div>
            </section>

            {/* EXAMPLES SECTION */}
            <section className="bg-white py-12 md:py-16 px-4">
               <div className="max-w-5xl mx-auto space-y-10 md:space-y-12">
                  <h2 className="text-2xl md:text-5xl font-headline font-bold text-center">Exemplos dos jogos</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { title: "Caça Palavras Bíblico", desc: "Estimule a leitura e reconhecimento de nomes bíblicos." },
                      { title: "Quiz Bíblico Infantil", desc: "Perguntas rápidas e divertidas para testar o conhecimento." },
                      { title: "Jogo da Memória Bíblico", desc: "Personagens e eventos marcantes para memorizar brincando." },
                      { title: "Desafio dos Personagens", desc: "Adivinhas sobre os grandes nomes da Bíblia." },
                      { title: "Complete a História", desc: "Exercício criativo para fixar os ensinamentos." }
                    ].map((game, i) => (
                      <Card key={i} className="border-none bg-background rounded-3xl hover:shadow-lg transition-all cursor-default">
                        <CardContent className="p-6 md:p-8 space-y-3">
                          <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center text-primary font-bold">{i+1}</div>
                          <h4 className="text-lg md:text-xl font-headline font-bold">{game.title}</h4>
                          <p className="text-foreground/70 text-sm md:text-base">{game.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <p className="text-center font-bold text-accent italic text-base md:text-lg">E muitos outros jogos simples e envolventes.</p>
               </div>
            </section>

            {/* BENEFITS */}
            <section className="bg-secondary/5 py-12 md:py-16 px-4">
               <div className="max-w-5xl mx-auto space-y-10 md:space-y-12">
                  <h2 className="text-2xl md:text-5xl font-headline font-bold text-center">Benefícios</h2>
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <ul className="space-y-4 md:space-y-6">
                      {[
                        "Tornar o aprendizado da Bíblia mais interessante",
                        "Criar momentos especiais em família",
                        "Ajudar seu filho a memorizar histórias e personagens",
                        "Diminuir o tempo de tela",
                        "Ensinar valores cristãos de forma leve"
                      ].map((benefit, i) => (
                        <li key={i} className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border-l-4 border-secondary">
                          <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-secondary shrink-0" />
                          <span className="font-bold text-base md:text-lg">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="bg-accent text-white p-8 rounded-[2rem] space-y-6 shadow-2xl rotate-1">
                      <h4 className="text-2xl font-headline font-bold">Resumo Rápido</h4>
                      <div className="space-y-4">
                        <div className="flex gap-3">
                          <div className="bg-white/20 p-1.5 rounded-lg h-fit"><X className="w-5 h-5" /></div>
                          <div>
                            <span className="block font-bold opacity-80 uppercase text-xs tracking-wider">Antes</span>
                            <p className="font-medium text-sm md:text-base">Distração e tédio ao falar de Deus.</p>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <div className="bg-white/20 p-1.5 rounded-lg h-fit"><CheckCircle2 className="w-5 h-5" /></div>
                          <div>
                            <span className="block font-bold opacity-80 uppercase text-xs tracking-wider">Depois</span>
                            <p className="font-medium text-sm md:text-base">Alegria e conexão espiritual real.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
               </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="bg-white py-12 md:py-16 px-4">
               <div className="max-w-5xl mx-auto space-y-10 md:space-y-12">
                  <h2 className="text-2xl md:text-5xl font-headline font-bold text-center">Pais disseram:</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    {[
                      "Meu filho começou a pedir para fazer as atividades.",
                      "Finalmente um jeito simples de viver a Bíblia em casa.",
                      "Foi só imprimir e já virou nosso momento em família.",
                      "As histórias ficaram muito mais fáceis de conversar com as crianças."
                    ].map((quote, i) => (
                      <div key={i} className="bg-background p-6 rounded-3xl relative">
                        <Star className="absolute top-4 right-4 text-primary fill-primary w-4 h-4 md:w-5 md:h-5" />
                        <p className="text-base md:text-lg italic font-medium">"{quote}"</p>
                      </div>
                    ))}
                  </div>
               </div>
            </section>

            {/* BONUS */}
            <section className="bg-background py-12 md:py-16 px-4">
               <div className="max-w-5xl mx-auto space-y-10 md:space-y-12">
                  <h2 className="text-2xl md:text-5xl font-headline font-bold text-center">Bônus Exclusivos</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      { icon: <PlusCircle />, title: "10 Atividades Bíblicas Extras", desc: "Ainda mais formas de manter os pequenos envolvidos por semanas." },
                      { icon: <Heart />, title: "Cartões de Versículos para Crianças", desc: "Versículos curtos e marcantes para memorizar em qualquer lugar." }
                    ].map((bonus, i) => (
                      <div key={i} className="bg-white p-8 rounded-[2rem] border-2 border-primary border-dashed relative">
                        <div className="absolute -top-4 -left-4 bg-primary text-foreground font-black px-4 py-1 rounded-full text-xs md:text-sm">BÔNUS {i+1}</div>
                        <div className="space-y-4">
                          <div className="text-primary">{React.cloneElement(bonus.icon as React.ReactElement, { className: "w-8 h-8 md:w-10 md:h-10" })}</div>
                          <h4 className="text-xl md:text-2xl font-headline font-bold">{bonus.title}</h4>
                          <p className="text-foreground/70 text-sm md:text-base font-medium">{bonus.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
               </div>
            </section>

            {/* OFFER BOX */}
            <section id="offer" ref={offerRef} className="bg-white py-12 md:py-16 px-4">
               <div className="max-w-3xl mx-auto bg-primary/10 rounded-[2rem] md:rounded-[3rem] p-6 md:p-12 border-4 border-primary space-y-8 md:space-y-10 text-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-primary/20 rounded-bl-full -mr-10 -mt-10" />
                  
                  <div className="space-y-3 md:space-y-4 relative z-10">
                    <h2 className="text-2xl md:text-5xl font-headline font-bold leading-tight">Garanta seu acesso hoje</h2>
                    <p className="font-bold text-accent tracking-wide text-sm md:text-base uppercase">Oferta por tempo limitado</p>
                  </div>

                  <div className="space-y-4 md:space-y-6 max-w-md mx-auto relative z-10">
                    {[
                      "30 Jogos Bíblicos Para Imprimir",
                      "Bônus: 10 Atividades Bíblicas Extras",
                      "Bônus: Cartões de Versículos para Crianças"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-left bg-white p-4 rounded-2xl shadow-sm">
                        <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-success shrink-0" />
                        <span className="font-bold text-sm md:text-base">{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-6 relative z-10">
                    <div className="space-y-1">
                      <span className="text-muted-foreground line-through text-base md:text-lg font-medium">De R$ 67,00 por</span>
                      <div className="text-5xl md:text-6xl font-headline font-bold text-accent">R$ 29,90</div>
                    </div>
                    <Button 
                      onClick={openCheckout}
                      size="lg" 
                      className="h-16 md:h-20 w-full md:w-80 px-12 text-xl md:text-2xl font-bold bg-accent text-white hover:bg-accent/90 rounded-full shadow-xl hover:shadow-2xl transition-all"
                    >
                      Comprar agora
                    </Button>
                    <p className="text-xs md:text-sm font-bold flex items-center justify-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4" /> Acesso imediato após a compra
                    </p>
                  </div>
               </div>
            </section>

            {/* GUARANTEE */}
            <section className="bg-background py-12 md:py-16 px-4 text-center">
              <div className="max-w-2xl mx-auto space-y-4 md:space-y-6">
                <ShieldCheck className="w-12 h-12 md:w-16 md:h-16 text-success mx-auto" />
                <h2 className="text-2xl md:text-3xl font-headline font-bold">Garantia de 7 dias</h2>
                <p className="text-lg md:text-xl text-foreground/80 font-medium px-2">
                  Se não for para você, é só pedir reembolso dentro de 7 dias. Simples, rápido e sem burocracia.
                </p>
              </div>
            </section>

            {/* FAQ */}
            <section className="bg-white py-12 md:py-16 px-4">
              <div className="max-w-3xl mx-auto space-y-8 md:space-y-12">
                <h2 className="text-2xl md:text-5xl font-headline font-bold text-center">Perguntas frequentes</h2>
                <Accordion type="single" collapsible className="w-full">
                  {[
                    { q: "Preciso ter algum conhecimento bíblico para usar os jogos?", a: "Não! Os jogos foram feitos para que qualquer pai ou mãe possa aplicar, mesmo que esteja começando a ensinar agora. Cada jogo vem com instruções claras." },
                    { q: "Para qual idade os jogos são indicados?", a: "A maioria das atividades é focada em crianças de 4 a 12 anos, mas crianças menores podem participar com ajuda e as maiores adoram os desafios competitivos." },
                    { q: "Como vou receber os jogos?", a: "Você receberá o acesso imediato em seu e-mail após a confirmação do pagamento. Os jogos estão em formato PDF, prontos para baixar e imprimir." },
                    { q: "Preciso comprar algum material extra?", a: "Apenas papel e impressora! Alguns jogos podem usar tesoura, cola ou lápis de cor, que são materiais que a maioria das famílias já tem em casa." }
                  ].map((item, i) => (
                    <AccordionItem key={i} value={`item-${i}`} className="border-b-2 border-primary/10">
                      <AccordionTrigger className="text-base md:text-lg font-bold hover:text-accent text-left">{item.q}</AccordionTrigger>
                      <AccordionContent className="text-foreground/70 text-base md:text-lg leading-relaxed font-medium">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </section>

            {/* Footer */}
            <footer className="bg-background py-8 md:py-10 px-4 border-t border-primary/10 text-center text-muted-foreground space-y-3">
               <p className="font-bold text-accent font-headline text-xl md:text-2xl">Divina Diversão</p>
               <p className="text-xs md:text-sm font-medium">© 2024 Todos os direitos reservados.</p>
            </footer>

            {/* Mobile Sticky CTA */}
            <div className="fixed bottom-0 left-0 w-full p-4 z-50 md:hidden bg-white/80 backdrop-blur-md border-t border-primary/20">
               <Button 
                 onClick={scrollToOffer}
                 className="w-full h-14 text-lg font-bold bg-accent text-white hover:bg-accent/90 rounded-full shadow-lg"
               >
                 Quero acesso agora
               </Button>
            </div>
          </div>
        )}
      </main>

      {/* Checkout Modal */}
      <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
        <DialogContent className="sm:max-w-md rounded-[2rem] p-0 overflow-hidden border-none">
          <div className="bg-accent p-6 text-center text-white font-headline font-bold text-2xl">
            Quase lá!
          </div>
          <div className="p-8 space-y-6 text-center">
            <div className="bg-background p-6 rounded-3xl border-2 border-primary/20 space-y-4">
              <div className="text-2xl md:text-3xl font-headline font-bold text-accent">Checkout aqui</div>
              <p className="text-muted-foreground font-medium">Esta é uma demonstração do processo de pagamento seguro.</p>
              <div className="space-y-2">
                <div className="flex justify-between font-bold">
                  <span>Produto</span>
                  <span>R$ 29,90</span>
                </div>
                <div className="h-px bg-primary/20" />
                <div className="flex justify-between text-xs text-muted-foreground font-bold">
                  <span>Acesso imediato</span>
                  <span>Garantido</span>
                </div>
              </div>
            </div>
            <Button 
              onClick={() => setIsCheckoutOpen(false)}
              className="w-full h-14 text-lg font-bold bg-accent text-white hover:bg-accent/90 rounded-full"
            >
              Finalizar Compra
            </Button>
            <DialogClose asChild>
              <button className="text-sm font-bold text-muted-foreground hover:text-foreground">Voltar</button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Subcomponents for cleaner architecture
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
    setTimeout(() => onSelect(option), 300);
  };

  return (
    <div className="step-transition w-full max-w-xl space-y-6 md:space-y-8 py-4 md:py-6">
      {/* Restart Link (Quiz Only) */}
      <div className="absolute top-6 right-6 z-10">
        <button 
          onClick={onRestart}
          className="text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-accent transition-colors"
        >
          Recomeçar
        </button>
      </div>

      {/* Logo inside Quiz */}
      <div className="flex justify-center mb-2">
        <div className="relative w-12 h-12 md:w-14 md:h-14">
          <Image 
            src={logoUrl}
            alt="Logo Divina Diversão"
            fill
            className="object-contain"
          />
        </div>
      </div>

      <div className="text-center space-y-2">
        <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent font-bold text-xs uppercase tracking-widest">
          Pergunta {stepNum} de {totalSteps}
        </span>
        <h2 className="text-2xl md:text-3xl font-headline font-bold leading-tight px-2 text-foreground">
          {title}
        </h2>
      </div>

      <div className="grid gap-3 md:gap-4">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(opt)}
            className={`option-button bg-white text-sm md:text-lg group ${selected === opt ? 'selected' : ''}`}
          >
            <span className="flex-1 font-bold">{opt}</span>
            <div className={`p-2 rounded-full transition-all ${selected === opt ? 'bg-accent text-white' : 'bg-primary/10 text-primary group-hover:bg-accent group-hover:text-white'}`}>
              <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
