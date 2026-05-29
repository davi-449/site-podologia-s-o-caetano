import { motion } from "framer-motion";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  CheckCircle2, 
  Sparkles, 
  Leaf, 
  Activity, 
  HeartHandshake, 
  ChevronRight,
  Stethoscope,
  Scissors
} from "lucide-react";
import { ImagePlaceholder } from "./ImagePlaceholder";

const WHATSAPP_NUMBER = "5511983813460";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
const LATITUDE = -23.621855;
const LONGITUDE = -46.561985;

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function App() {
  return (
    <div className="min-h-screen bg-background overflow-hidden selection:bg-primary selection:text-white">
      {/* Navigation (Sticky Glassmorphism) */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/20">
        <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-primary" />
            <span className="font-heading font-bold text-xl md:text-2xl tracking-tight text-foreground">
              Podologia<span className="text-primary">São Caetano</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#sobre" className="text-sm font-medium hover:text-primary transition-colors">Sobre</a>
            <a href="#servicos" className="text-sm font-medium hover:text-primary transition-colors">Tratamentos</a>
            <a href="#vip" className="text-sm font-medium hover:text-primary transition-colors">Experiência VIP</a>
            <a href="#depoimentos" className="text-sm font-medium hover:text-primary transition-colors">Avaliações</a>
          </div>
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-full font-medium transition-all hover:scale-105 shadow-lg shadow-primary/20"
          >
            <Phone className="w-4 h-4" />
            <span>Agendar Consulta</span>
          </a>
        </div>
      </nav>

      <main>
        {/* 1. Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4 md:px-6">
          <div className="absolute inset-0 z-0 opacity-40">
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute top-40 right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
          </div>
          
          <div className="container mx-auto max-w-6xl relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="flex flex-col gap-6"
            >
              <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 w-fit">
                <Star className="w-4 h-4 text-accent fill-accent" />
                <span className="text-sm font-medium">4.9/5 (67 Avaliações) em São Caetano do Sul</span>
              </motion.div>
              
              <motion.h1 variants={fadeIn} className="text-5xl md:text-6xl font-heading font-bold leading-[1.1] text-foreground">
                A Referência em <span className="text-primary">Podologia Premium</span> em São Caetano
              </motion.h1>
              
              <motion.p variants={fadeIn} className="text-lg md:text-xl text-stone-600 max-w-xl leading-relaxed">
                Descubra o conforto absoluto. Tratamentos avançados, higiene impecável e uma experiência relaxante que seus pés merecem no coração de Santa Paula.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 pt-4">
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-medium text-lg transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1"
                >
                  <Phone className="w-5 h-5" />
                  <span>Agendar Minha Consulta VIP</span>
                </a>
                <a 
                  href="#servicos"
                  className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-medium text-lg glass border border-foreground/10 hover:bg-white/80 transition-all"
                >
                  <span>Ver Tratamentos</span>
                </a>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <ImagePlaceholder text="Foto Principal da Clínica (Ambiente Premium/SPA)" icon={Sparkles} className="aspect-[4/5] md:aspect-square" />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 glass p-4 rounded-2xl flex items-center gap-4 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="bg-green-100 p-3 rounded-full text-green-600">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">Alívio Imediato</p>
                  <p className="text-xs text-stone-500">Sem dor, com conforto</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. Sobre a Clínica */}
        <section id="sobre" className="py-20 md:py-32 bg-secondary/30 relative">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeIn}
              >
                <ImagePlaceholder text="Profissional Realizando Atendimento Humanizado" icon={HeartHandshake} className="aspect-[3/4]" />
              </motion.div>
              
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={staggerContainer}
                className="flex flex-col gap-6"
              >
                <h2 className="text-3xl md:text-5xl font-heading font-bold">
                  Sua Saúde Começa Pela <span className="text-primary">Base</span>
                </h2>
                <p className="text-lg text-stone-600 leading-relaxed">
                  Localizada estrategicamente no bairro Santa Paula, a Podologia São Caetano nasceu da paixão por devolver o conforto e a mobilidade aos nossos pacientes. Não somos apenas um local para cortar unhas; somos um centro de saúde e bem-estar dos pés.
                </p>
                
                <div className="space-y-4 pt-6">
                  {[
                    "Esterilização rigorosa de nível hospitalar",
                    "Ambiente climatizado, silencioso e relaxante",
                    "Equipamentos de última geração e alta precisão",
                    "Atendimento personalizado para todas as idades"
                  ].map((item, index) => (
                    <motion.div key={index} variants={fadeIn} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-medium text-stone-700">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 3. Serviços Detalhados */}
        <section id="servicos" className="py-20 md:py-32 px-4 md:px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-primary font-bold tracking-wider uppercase text-sm"
              >
                Nossos Tratamentos
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl font-heading font-bold mt-2"
              >
                Soluções Completas para Seus Pés
              </motion.h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Podologia Tradicional",
                  desc: "Corte técnico, desbaste de calos e calosidades, tratamento de fissuras e hidratação profunda.",
                  icon: Stethoscope
                },
                {
                  title: "Tratamento de Unha Encravada",
                  desc: "Técnicas indolores com órteses para correção do crescimento da unha (Onicocriptose).",
                  icon: Scissors
                },
                {
                  title: "Podologia Geriátrica",
                  desc: "Cuidado delicado e especializado para pés de idosos, prevenindo complicações e infecções.",
                  icon: HeartHandshake
                },
                {
                  title: "Pé Diabético",
                  desc: "Acompanhamento rigoroso e profilaxia para pacientes com diabetes, com avaliação de sensibilidade.",
                  icon: Activity
                },
                {
                  title: "Tratamento de Micoses",
                  desc: "Protocolos avançados (Laserterapia) para fungos nas unhas e pele, acelerando a recuperação.",
                  icon: Sparkles
                },
                {
                  title: "Reflexologia Podal",
                  desc: "Massagem terapêutica em pontos específicos para alívio de tensões, estresse e dores no corpo.",
                  icon: Leaf
                }
              ].map((service, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass p-8 rounded-2xl hover:bg-white hover:shadow-2xl transition-all duration-300 group cursor-pointer"
                >
                  <div className="w-14 h-14 bg-secondary/50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold font-heading mb-3 text-foreground">{service.title}</h3>
                  <p className="text-stone-600 leading-relaxed mb-6">{service.desc}</p>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-accent transition-colors">
                    Saiba mais <ChevronRight className="w-4 h-4" />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. A Experiência VIP (Diferencial Exclusivo) */}
        <section id="vip" className="py-20 md:py-32 relative overflow-hidden bg-stone-900 text-white">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] bg-[length:30px_30px]"></div>
          </div>
          
          <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark mb-8">
                  <Sparkles className="w-4 h-4 text-accent" />
                  <span className="text-sm font-medium text-white/90">Diferencial Exclusivo</span>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                  O <span className="text-accent">Spa dos Pés VIP</span> da Podologia São Caetano
                </h2>
                
                <p className="text-lg text-white/70 mb-8 leading-relaxed">
                  Eleve seu tratamento a um nível de relaxamento inesquecível. Desenvolvemos um protocolo exclusivo que combina a precisão técnica da podologia com o luxo de um spa de alto padrão.
                </p>
                
                <ul className="space-y-6 mb-10">
                  {[
                    "Escalda-pés com sais terapêuticos e óleos essenciais importados",
                    "Esfoliação profunda para renovação celular completa",
                    "Hidratação intensiva com cremes de alta performance",
                    "Massagem relaxante prolongada com pedras quentes"
                  ].map((item, i) => (
                    <motion.li key={i} variants={fadeIn} className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <CheckCircle2 className="w-4 h-4 text-accent" />
                      </div>
                      <span className="text-white/80">{item}</span>
                    </motion.li>
                  ))}
                </ul>
                
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-stone-900 px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Reservar Minha Sessão VIP</span>
                </a>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <ImagePlaceholder text="Ambiente do Spa dos Pés (Iluminação baixa, pétalas, luxo)" icon={Sparkles} className="aspect-square rounded-3xl" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* 5. Depoimentos (Social Proof) */}
        <section id="depoimentos" className="py-20 md:py-32 bg-secondary/20">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
             <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-heading font-bold mt-2">
                O que dizem nossos pacientes
              </h2>
              <div className="flex justify-center items-center gap-2 mt-6">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <span className="font-bold text-xl">4.9/5</span>
                <span className="text-stone-500">(Baseado em 67 avaliações reais)</span>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Maria Silva",
                  text: "Melhor clínica de podologia do ABC! Atendimento impecável, resolvi meu problema de unha encravada sem dor alguma. O ambiente é um luxo."
                },
                {
                  name: "Carlos Roberto",
                  text: "Faço acompanhamento mensal para pé diabético. A segurança e higiene do local me deixam muito tranquilo. Profissionais extremamente capacitados."
                },
                {
                  name: "Fernanda Costa",
                  text: "O Spa dos Pés VIP é uma experiência que todo mundo deveria provar! Saí flutuando da clínica. Recomendo de olhos fechados."
                }
              ].map((review, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass p-8 rounded-2xl relative"
                >
                  <div className="flex text-yellow-400 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-stone-600 mb-6 italic">"{review.text}"</p>
                  <p className="font-bold font-heading text-foreground">{review.name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Localização e Contato */}
        <section id="contato" className="py-20 md:py-32 px-4 md:px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-12 rounded-3xl overflow-hidden glass shadow-2xl">
              <div className="p-10 md:p-16 flex flex-col justify-center bg-white/50">
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-8">
                  Agende sua visita hoje mesmo
                </h2>
                
                <div className="space-y-8 mb-12">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Localização Privilegiada</h4>
                      <p className="text-stone-600">R. São Paulo, 1983 - Santa Paula<br />São Caetano do Sul - SP, 09541-100</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Horário de Atendimento</h4>
                      <p className="text-stone-600">Segunda a Sexta: 08:00 - 19:00<br />Sábados: 08:00 - 13:00</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Contato Direto</h4>
                      <p className="text-stone-600">(11) 98381-3460</p>
                    </div>
                  </div>
                </div>
                
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20b858] text-white px-8 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 shadow-xl shadow-[#25D366]/20"
                >
                  <Phone className="w-5 h-5" />
                  <span>Falar agora no WhatsApp</span>
                </a>
              </div>
              
              <div className="relative h-[400px] lg:h-auto">
                <iframe 
                  className="w-full h-full border-0 absolute inset-0 grayscale-[20%] contrast-125" 
                  loading="lazy" 
                  allowFullScreen 
                  src={`https://maps.google.com/maps?q=${LATITUDE},${LONGITUDE}&z=16&output=embed`}
                  title="Mapa Podologia São Caetano"
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-stone-950 text-white/50 py-8 border-t border-white/10">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} Podologia São Caetano. Todos os direitos reservados.</p>
          <p className="text-xs mt-2">Design e Desenvolvimento Premium.</p>
        </div>
      </footer>
    </div>
  );
}