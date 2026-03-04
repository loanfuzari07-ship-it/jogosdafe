
"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  CheckCircle2, 
  ChevronRight, 
  BookOpen, 
  Users, 
  Gamepad2, 
  Smile, 
  Star, 
  Clock, 
  Heart, 
  ArrowRight,
  Printer,
  ShieldCheck,
  PlusCircle,
  HelpCircle,
  X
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
type Step = 'intro' | 'q1' | 'q2' | 'q3' | 'q4' | 'q5' | 'processing' | 'result' | 'final-q' | 'sales-page';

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

      {/* Restart Link (Quiz & Result) */}
      {['q1', 'q2', 'q3', 'q4', 'q5', 'result', 'final-q'].includes(state.currentStep) && (
        <div className="absolute top-6 right-6 z-10">
          <button 
            onClick={restart}
            className="text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-accent transition-colors"
          >
            Recomeçar
          </button>
        </div>
      )}

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 pt-2 pb-12 flex flex-col items-center">
        
        {state.currentStep === 'intro' && (
          <div className="step-transition text-center space-y-6 pt-2 pb-10">
             <div className="space-y-4">
                {/* Logo Section */}
                <div className="flex justify-center mb-2">
                  <div className="relative w-20 h-20 overflow-hidden rounded-full">
                    <Image 
                      src={PlaceHolderImages.find(img => img.id === 'logo-imgur')?.imageUrl || ''}
                      alt="Logo Divina Diversão"
                      fill
                      className="object-cover"
                      data-ai-hint="logo bible"
                    />
                  </div>
                </div>

                <h1 className="text-4xl md:text-6xl font-headline text-foreground leading-tight px-4">
                  Transforme histórias da Bíblia em momentos que seu filho vai lembrar <span className="text-accent underline decoration-primary decoration-4 underline-offset-4">para sempre!</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  30 jogos bíblicos interativos e prontos para imprimir que ensinam a Palavra de forma divertida em família.
                </p>

                {/* Hero Image Mockup (Clean) */}
                <div className="relative w-full max-w-3xl mx-auto aspect-[16/9] mt-4">
                  <Image 
                    src={PlaceHolderImages.find(img => img.id === 'hero-imgur')?.imageUrl || ''}
                    alt="Divina Diversão - Jogos Bíblicos"
                    fill
                    className="object-contain"
                    priority
                    data-ai-hint="biblical games"
                  />
                </div>
             </div>
             <div className="bg-white p-6 rounded-3xl shadow-xl border border-primary/10 max-w-md mx-auto space-y-4">
                <div className="flex items-center gap-3 text-left">
                  <div className="bg-secondary/20 p-1.5 rounded-lg"><Users className="w-5 h-5 text-secondary" /></div>
                  <span className="font-semibold text-foreground">Ideal para crianças de 4 a 10 anos</span>
                </div>
                <div className="flex items-center gap-3 text-left">
                   <div className="bg-secondary/20 p-1.5 rounded-lg"><Gamepad2 className="w-5 h-5 text-secondary" /></div>
                   <span className="font-semibold text-foreground">Atividades simples e envolventes</span>
                </div>
                <div className="flex items-center gap-3 text-left">
                   <div className="bg-secondary/20 p-1.5 rounded-lg"><Heart className="w-5 h-5 text-secondary" /></div>
                   <span className="font-semibold text-foreground">Perfeito para momentos especiais em família</span>
                </div>
             </div>
             <div className="space-y-3">
                <Button 
                  onClick={() => updateStep('q1')}
                  size="lg" 
                  className="h-16 px-12 text-xl font-bold bg-accent text-white hover:bg-accent/90 rounded-full shadow-lg hover:shadow-xl transition-all active:scale-95"
                >
                  Começar <ArrowRight className="ml-2 w-6 h-6" />
                </Button>
                <p className="text-sm text-muted-foreground">Leva menos de 1 minuto</p>
             </div>
          </div>
        )}

        {/* QUIZ SCREENS */}
        {state.currentStep === 'q1' && (
          <QuizQuestion 
            title="Qual a idade do seu filho?"
            options={["3 a 5 anos", "6 a 8 anos", "9 a 12 anos", "Mais de 12 anos"]}
            onSelect={(val) => saveAnswer('q1', val, 'q2')}
          />
        )}
        {/* ... (rest of the quiz steps remain same, but I'll ensure full content) */}
        {state.currentStep === 'q2' && (
          <QuizQuestion 
            title="Quanto tempo por dia seu filho costuma passar no celular, tablet ou TV?"
            options={["Quase não usa", "Até 1 hora por dia", "Entre 1 e 3 horas", "Mais de 3 horas"]}
            onSelect={(val) => saveAnswer('q2', val, 'q3')}
          />
        )}
        {state.currentStep === 'q3' && (
          <QuizQuestion 
            title="Seu filho demonstra interesse em ouvir histórias da Bíblia?"
            options={["Sim, ele gosta bastante", "Às vezes se interessa", "Perde o interesse rápido", "Ainda não tem muito interesse"]}
            onSelect={(val) => saveAnswer('q3', val, 'q4')}
          />
        )}
        {state.currentStep === 'q4' && (
          <QuizQuestion 
            title="Qual é o maior desafio ao ensinar a Bíblia para seu filho?"
            options={["Ele se distrai facilmente", "Não sei como tornar o momento mais interessante", "Falta ideias de atividades", "Falta tempo para preparar algo"]}
            onSelect={(val) => saveAnswer('q4', val, 'q5')}
          />
        )}
        {state.currentStep === 'q5' && (
          <QuizQuestion 
            title="Como você gostaria que seu filho aprendesse as histórias da Bíblia?"
            options={["De forma divertida", "Participando mais das histórias", "Com atividades práticas", "Em momentos especiais em família"]}
            onSelect={(val) => saveAnswer('q5', val, 'processing')}
          />
        )}

        {/* PROCESSING SCREEN */}
        {state.currentStep === 'processing' && (
          <div className="step-transition w-full max-w-md py-10 space-y-10 text-center">
             <div className="space-y-4">
               <h2 className="text-3xl font-headline text-foreground">Analisando suas respostas...</h2>
               <div className="relative h-4 bg-white/50 rounded-full overflow-hidden">
                 <div className="h-full bg-primary animate-[progress_3s_ease-out_forwards]" style={{ width: '100%' }} />
               </div>
             </div>
             <div className="space-y-6 text-left">
               {[
                 "Identificando a melhor forma de envolver seu filho com a Palavra",
                 "Selecionando atividades ideais para a idade dele",
                 "Preparando uma recomendação especial para você"
               ].map((text, i) => (
                 <div key={i} className="flex items-center gap-4 animate-fade-in" style={{ animationDelay: `${i * 800}ms`, opacity: checks[i] ? 1 : 0.3 }}>
                   <div className={`p-1 rounded-full ${checks[i] ? 'bg-success/20 text-success' : 'bg-muted text-muted-foreground'}`}>
                      <CheckCircle2 className="w-6 h-6" />
                   </div>
                   <p className="font-semibold text-foreground">{text}</p>
                 </div>
               ))}
             </div>
          </div>
        )}

        {/* RESULT SCREEN */}
        {state.currentStep === 'result' && (
          <div className="step-transition w-full space-y-10 py-6">
             <div className="text-center space-y-4">
                <div className="inline-block px-4 py-1 rounded-full bg-secondary/20 text-secondary font-bold text-sm tracking-widest uppercase">Seu Resultado</div>
                <h2 className="text-3xl md:text-4xl font-headline">O aprendizado do seu filho</h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Pelas suas respostas, seu filho tende a aprender muito mais quando as histórias da Bíblia são vividas de forma interativa e divertida, e não apenas ouvindo.
                  Quando as crianças participam das histórias, o interesse aumenta muito.
                </p>
                <p className="text-lg font-bold text-primary">
                  Por isso muitos pais estão usando jogos bíblicos interativos para transformar momentos simples em momentos especiais de fé em família.
                </p>
             </div>

             <div className="bg-white rounded-3xl p-8 shadow-xl border border-primary/10 overflow-hidden relative">
                <div className="grid md:grid-cols-2 gap-10">
                   <div className="space-y-6">
                      <h3 className="text-2xl font-headline flex items-center gap-2">😓 Antes:</h3>
                      <ul className="space-y-4">
                        {["Crianças grudadas no celular", "Pai ou mãe sem ideias do que fazer", "A Bíblia parece algo 'chato' para os filhos", "Culpa por não conseguir ensinar mais sobre Deus"].map((t, i) => (
                          <li key={i} className="flex items-start gap-2 text-muted-foreground">
                            <span className="text-accent text-xl mt-1 leading-none">•</span>
                            <span className="font-medium">{t}</span>
                          </li>
                        ))}
                      </ul>
                   </div>
                   <div className="space-y-6">
                      <h3 className="text-2xl font-headline flex items-center gap-2 text-success">✨ Depois:</h3>
                      <ul className="space-y-4">
                        {["Família reunida aprendendo e brincando juntos", "É só imprimir, abrir e começar", "As histórias da Bíblia viram momentos divertidos", "Alegria de ver seu filho se aproximando de Deus"].map((t, i) => (
                          <li key={i} className="flex items-start gap-2 text-foreground">
                            <CheckCircle2 className="w-5 h-5 text-success mt-1 shrink-0" />
                            <span className="font-bold">{t}</span>
                          </li>
                        ))}
                      </ul>
                   </div>
                </div>
             </div>

             <div className="text-center">
                <Button 
                  onClick={() => updateStep('final-q')}
                  size="lg" 
                  className="h-16 px-12 text-xl font-bold bg-accent text-white hover:bg-accent/90 rounded-full"
                >
                  Ver como começar
                </Button>
             </div>
          </div>
        )}

        {/* FINAL QUESTION */}
        {state.currentStep === 'final-q' && (
          <div className="step-transition w-full max-w-2xl py-10 space-y-8 text-center">
             <h2 className="text-3xl md:text-4xl font-headline leading-tight">
               Você gostaria de ter acesso aos 30 jogos bíblicos interativos e prontos para imprimir para viver esses momentos com seu filho em casa?
             </h2>
             <div className="grid gap-4">
               <button 
                onClick={() => { logEvent('final_question_choice_a'); updateStep('sales-page'); }}
                className="option-button group border-2 border-primary/20 hover:border-primary"
               >
                 <span className="flex-1">Sim, quero receber acesso aos jogos agora</span>
                 <ChevronRight className="w-6 h-6 text-primary group-hover:translate-x-1 transition-transform" />
               </button>
               <button 
                onClick={() => { logEvent('final_question_choice_b'); updateStep('sales-page'); }}
                className="option-button group border-2 border-primary/20 hover:border-primary"
               >
                 <span className="flex-1">Quero ver os jogos e entender como funciona</span>
                 <ChevronRight className="w-6 h-6 text-primary group-hover:translate-x-1 transition-transform" />
               </button>
             </div>
          </div>
        )}

        {/* SALES PAGE */}
        {state.currentStep === 'sales-page' && (
          <div className="step-transition w-full" ref={salesPageRef}>
            
            {/* HERO SECTION */}
            <section className="bg-white py-16 px-4">
               <div className="max-w-5xl mx-auto text-center space-y-8">
                  <div className="flex justify-center mb-4">
                    <div className="relative w-16 h-16 overflow-hidden rounded-full">
                      <Image 
                        src={PlaceHolderImages.find(img => img.id === 'logo-imgur')?.imageUrl || ''}
                        alt="Logo Divina Diversão"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <h1 className="text-4xl md:text-7xl font-headline leading-tight">
                    Transforme histórias da Bíblia em momentos que seu filho vai lembrar <span className="text-accent">para sempre!</span>
                  </h1>
                  <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
                    Com 30 jogos bíblicos interativos e prontos para imprimir, você transforma o ensino da Palavra em momentos divertidos e especiais em família.
                  </p>
                  <Button 
                    onClick={scrollToOffer}
                    size="lg" 
                    className="h-16 px-12 text-xl font-bold bg-accent text-white hover:bg-accent/90 rounded-full"
                  >
                    Quero acesso agora
                  </Button>
               </div>
            </section>

            {/* WHAT YOU GET */}
            <section className="bg-background py-16 px-4">
               <div className="max-w-5xl mx-auto space-y-12">
                  <div className="text-center space-y-4">
                    <h2 className="text-3xl md:text-5xl font-headline">O que você recebe</h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                      Você terá 30 jogos bíblicos interativos e prontos para imprimir, feitos para ajudar crianças a aprender as histórias da Bíblia de forma leve e divertida.
                    </p>
                  </div>
                  <div className="grid md:grid-cols-4 gap-6">
                    {[
                      { icon: <Printer />, title: "Prontos para imprimir" },
                      { icon: <CheckCircle2 />, title: "Fáceis de aplicar" },
                      { icon: <Users />, title: "Feitos para crianças" },
                      { icon: <Heart />, title: "Perfeitos em família" }
                    ].map((item, i) => (
                      <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-primary/10 text-center space-y-3">
                         <div className="text-secondary w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center">
                           {React.cloneElement(item.icon as React.ReactElement, { className: "w-6 h-6" })}
                         </div>
                         <h4 className="font-bold text-foreground">{item.title}</h4>
                      </div>
                    ))}
                  </div>
               </div>
            </section>

            {/* EXAMPLES SECTION */}
            <section className="bg-white py-16 px-4">
               <div className="max-w-5xl mx-auto space-y-12">
                  <h2 className="text-3xl md:text-5xl font-headline text-center">Exemplos dos jogos</h2>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { title: "Caça Palavras Bíblico", desc: "Estimule a leitura e reconhecimento de nomes bíblicos." },
                      { title: "Quiz Bíblico Infantil", desc: "Perguntas rápidas e divertidas para testar o conhecimento." },
                      { title: "Jogo da Memória Bíblico", desc: "Personagens e eventos marcantes para memorizar brincando." },
                      { title: "Desafio dos Personagens", desc: "Adivinhas sobre os grandes nomes da Bíblia." },
                      { title: "Complete a História", desc: "Exercício criativo para fixar os ensinamentos." }
                    ].map((game, i) => (
                      <Card key={i} className="border-none bg-background rounded-3xl hover:shadow-lg transition-all cursor-default">
                        <CardContent className="p-8 space-y-3">
                          <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center text-primary font-bold">{i+1}</div>
                          <h4 className="text-xl font-headline">{game.title}</h4>
                          <p className="text-muted-foreground">{game.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <p className="text-center font-bold text-accent italic">E muitos outros jogos simples e envolventes.</p>
               </div>
            </section>

            {/* BENEFITS */}
            <section className="bg-secondary/5 py-16 px-4">
               <div className="max-w-5xl mx-auto space-y-12">
                  <h2 className="text-3xl md:text-5xl font-headline text-center">Benefícios</h2>
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <ul className="space-y-6">
                      {[
                        "Tornar o aprendizado da Bíblia mais interessante",
                        "Criar momentos especiais em família",
                        "Ajudar seu filho a memorizar histórias e personagens",
                        "Diminuir o tempo de tela",
                        "Ensinar valores cristãos de forma leve"
                      ].map((benefit, i) => (
                        <li key={i} className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border-l-4 border-secondary">
                          <CheckCircle2 className="w-6 h-6 text-secondary shrink-0" />
                          <span className="font-bold text-lg">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="bg-accent text-white p-8 rounded-[2rem] space-y-6 shadow-2xl rotate-1">
                      <h4 className="text-2xl font-headline">Resumo Rápido</h4>
                      <div className="space-y-4">
                        <div className="flex gap-3">
                          <div className="bg-white/20 p-1.5 rounded-lg h-fit"><X className="w-5 h-5" /></div>
                          <div>
                            <span className="block font-bold opacity-80 uppercase text-xs">Antes</span>
                            <p className="font-medium">Distração e tédio ao falar de Deus.</p>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <div className="bg-white/20 p-1.5 rounded-lg h-fit"><CheckCircle2 className="w-5 h-5" /></div>
                          <div>
                            <span className="block font-bold opacity-80 uppercase text-xs">Depois</span>
                            <p className="font-medium">Alegria e conexão espiritual real.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
               </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="bg-white py-16 px-4">
               <div className="max-w-5xl mx-auto space-y-12">
                  <h2 className="text-3xl md:text-5xl font-headline text-center">Pais disseram:</h2>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {[
                      "Meu filho começou a pedir para fazer as atividades.",
                      "Finalmente um jeito simples de viver a Bíblia em casa.",
                      "Foi só imprimir e já virou nosso momento em família.",
                      "As histórias ficaram muito mais fáceis de conversar com as crianças."
                    ].map((quote, i) => (
                      <div key={i} className="bg-background p-6 rounded-3xl relative">
                        <Star className="absolute top-4 right-4 text-primary fill-primary w-5 h-5" />
                        <p className="text-lg italic font-medium">"{quote}"</p>
                      </div>
                    ))}
                  </div>
               </div>
            </section>

            {/* BONUS */}
            <section className="bg-background py-16 px-4">
               <div className="max-w-5xl mx-auto space-y-12">
                  <h2 className="text-3xl md:text-5xl font-headline text-center">Bônus Exclusivos</h2>
                  <div className="grid sm:grid-cols-2 gap-8">
                    {[
                      { icon: <PlusCircle />, title: "10 Atividades Bíblicas Extras", desc: "Ainda mais formas de manter os pequenos envolvidos por semanas." },
                      { icon: <Heart />, title: "Cartões de Versículos para Crianças", desc: "Versículos curtos e marcantes para memorizar em qualquer lugar." }
                    ].map((bonus, i) => (
                      <div key={i} className="bg-white p-8 rounded-[2rem] border-2 border-primary border-dashed relative">
                        <div className="absolute -top-4 -left-4 bg-primary text-foreground font-black px-4 py-1 rounded-full text-sm">BÔNUS {i+1}</div>
                        <div className="space-y-4">
                          <div className="text-primary">{React.cloneElement(bonus.icon as React.ReactElement, { className: "w-10 h-10" })}</div>
                          <h4 className="text-2xl font-headline">{bonus.title}</h4>
                          <p className="text-muted-foreground">{bonus.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
               </div>
            </section>

            {/* OFFER BOX */}
            <section id="offer" ref={offerRef} className="bg-white py-16 px-4">
               <div className="max-w-3xl mx-auto bg-primary/10 rounded-[3rem] p-8 md:p-12 border-4 border-primary space-y-10 text-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-bl-full -mr-10 -mt-10" />
                  
                  <div className="space-y-4 relative z-10">
                    <h2 className="text-3xl md:text-5xl font-headline">Garanta seu acesso hoje</h2>
                    <p className="font-bold text-accent">Oferta por tempo limitado</p>
                  </div>

                  <div className="space-y-6 max-w-md mx-auto relative z-10">
                    {[
                      "30 Jogos Bíblicos Para Imprimir",
                      "Bônus: 10 Atividades Bíblicas Extras",
                      "Bônus: Cartões de Versículos para Crianças"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-left bg-white p-4 rounded-2xl shadow-sm">
                        <CheckCircle2 className="w-6 h-6 text-success shrink-0" />
                        <span className="font-bold">{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-6 relative z-10">
                    <div className="space-y-1">
                      <span className="text-muted-foreground line-through text-lg">De R$ 67,00 por</span>
                      <div className="text-6xl font-headline text-accent">R$ 29,90</div>
                    </div>
                    <Button 
                      onClick={openCheckout}
                      size="lg" 
                      className="h-20 w-full md:w-80 px-12 text-2xl font-bold bg-accent text-white hover:bg-accent/90 rounded-full shadow-xl hover:shadow-2xl transition-all"
                    >
                      Comprar agora
                    </Button>
                    <p className="text-sm font-bold flex items-center justify-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4" /> Acesso imediato após a compra
                    </p>
                  </div>
               </div>
            </section>

            {/* GUARANTEE */}
            <section className="bg-background py-16 px-4 text-center">
              <div className="max-w-2xl mx-auto space-y-6">
                <ShieldCheck className="w-16 h-16 text-success mx-auto" />
                <h2 className="text-3xl font-headline">Garantia de 7 dias</h2>
                <p className="text-xl text-muted-foreground">
                  Se não for para você, é só pedir reembolso dentro de 7 dias. Simples, rápido e sem burocracia.
                </p>
              </div>
            </section>

            {/* FAQ */}
            <section className="bg-white py-16 px-4">
              <div className="max-w-3xl mx-auto space-y-12">
                <h2 className="text-3xl md:text-5xl font-headline text-center">Perguntas frequentes</h2>
                <Accordion type="single" collapsible className="w-full">
                  {[
                    { q: "Preciso ter algum conhecimento bíblico para usar os jogos?", a: "Não! Os jogos foram feitos para que qualquer pai ou mãe possa aplicar, mesmo que esteja começando a ensinar agora. Cada jogo vem com instruções claras." },
                    { q: "Para qual idade os jogos são indicados?", a: "A maioria das atividades é focada em crianças de 4 a 10 anos, mas crianças menores podem participar com ajuda e as maiores adoram os desafios competitivos." },
                    { q: "Como vou receber os jogos?", a: "Você receberá o acesso imediato em seu e-mail após a confirmação do pagamento. Os jogos estão em formato PDF, prontos para baixar e imprimir." },
                    { q: "Preciso comprar algum material extra?", a: "Apenas papel e impressora! Alguns jogos podem usar tesoura, cola ou lápis de cor, que são materiais que a maioria das famílias já tem em casa." }
                  ].map((item, i) => (
                    <AccordionItem key={i} value={`item-${i}`} className="border-b-2 border-primary/10">
                      <AccordionTrigger className="text-lg font-bold hover:text-primary text-left">{item.q}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-lg leading-relaxed">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </section>

            {/* Footer */}
            <footer className="bg-background py-10 px-4 border-t border-primary/10 text-center text-muted-foreground space-y-4">
               <p className="font-bold text-primary font-headline text-2xl">Divina Diversão</p>
               <p className="text-sm">© 2024 Todos os direitos reservados.</p>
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
          <div className="bg-primary p-6 text-center text-foreground font-headline text-2xl">
            Quase lá!
          </div>
          <div className="p-8 space-y-6 text-center">
            <div className="bg-background p-6 rounded-3xl border-2 border-primary/20 space-y-4">
              <div className="text-3xl font-headline text-accent">Checkout aqui</div>
              <p className="text-muted-foreground">Esta é uma demonstração do processo de pagamento seguro.</p>
              <div className="space-y-2">
                <div className="flex justify-between font-bold">
                  <span>Produto</span>
                  <span>R$ 29,90</span>
                </div>
                <div className="h-px bg-primary/20" />
                <div className="flex justify-between text-xs text-muted-foreground">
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
function QuizQuestion({ title, options, onSelect }: { title: string, options: string[], onSelect: (val: string) => void }) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (option: string) => {
    setSelected(option);
    setTimeout(() => onSelect(option), 300);
  };

  return (
    <div className="step-transition w-full max-w-xl space-y-10 py-10">
      <h2 className="text-3xl md:text-4xl font-headline text-center leading-tight">
        {title}
      </h2>
      <div className="grid gap-4">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(opt)}
            className={`option-button ${selected === opt ? 'selected' : ''}`}
          >
            <span className="flex-1">{opt}</span>
            <ChevronRight className={`w-6 h-6 text-primary transition-opacity ${selected === opt ? 'opacity-100' : 'opacity-30'}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
