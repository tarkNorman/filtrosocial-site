import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Check, Shield, Lock, Sparkles, ArrowRight, Star, Quote, Users, Globe, Mail } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

export default function FiltroSocialLanding() {
  return (
    <div className="min-h-screen text-white bg-[radial-gradient(1200px_600px_at_50%_-10%,rgba(88,101,242,0.20),transparent),linear-gradient(180deg,#070815,60%,#0b1022)]">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/30 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 shadow-lg" />
            <span className="font-semibold tracking-wide">FiltroSocial</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
            <a href="#como-funciona" className="hover:text-white">Como funciona</a>
            <a href="#por-que" className="hover:text-white">Por quê?</a>
            <a href="#planos" className="hover:text-white">Planos</a>
            <a href="#depoimentos" className="hover:text-white">Depoimentos</a>
            <a href="#seguranca" className="hover:text-white">Segurança</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="hidden sm:inline-flex text-white/90">Entrar</Button>
            <a href="#cta"><Button className="bg-indigo-500 hover:bg-indigo-400 text-white">Comece Agora</Button></a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-40 bg-[radial-gradient(700px_200px_at_80%_10%,rgba(168,85,247,0.25),transparent)]" />
        <div className="mx-auto max-w-7xl px-4 py-20 lg:py-28 grid lg:grid-cols-2 gap-10 items-center">
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-bold leading-tight">
              Sua imagem online,
              <span className="block bg-gradient-to-r from-indigo-300 via-sky-300 to-fuchsia-300 bg-clip-text text-transparent">sob controle.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-4 text-white/80 max-w-xl">
              Auditoria inteligente de redes sociais. Detecte conteúdos arriscados, proteja sua reputação e escolha o que manter, arquivar ou remover.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-6 flex flex-wrap items-center gap-3" id="cta">
              <Button size="lg" className="bg-indigo-500 hover:bg-indigo-400">
                <Sparkles className="mr-2 h-5 w-5" /> Comece agora – Auditoria gratuita
              </Button>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10">
                    Ver exemplo de relatório
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-2xl bg-[#0b1022] text-white border-white/10">
                  <DialogHeader>
                    <DialogTitle>Exemplo de Relatório — FiltroSocial</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 text-sm text-white/90">
                    <div className="grid grid-cols-2 gap-4">
                      <Card className="bg-white/5 border-white/10">
                        <CardHeader>
                          <CardTitle className="text-base">Pontuação de Reputação</CardTitle>
                          <CardDescription className="text-white/70">78 / 100 (Bom)</CardDescription>
                        </CardHeader>
                        <CardContent className="text-white/80">
                          Principais fatores: linguagem inadequada (3), fotos com bebida (2), discussões polarizadas (1).
                        </CardContent>
                      </Card>
                      <Card className="bg-white/5 border-white/10">
                        <CardHeader>
                          <CardTitle className="text-base">Ações Sugeridas</CardTitle>
                          <CardDescription className="text-white/70">12 conteúdos a revisar</CardDescription>
                        </CardHeader>
                        <CardContent className="text-white/80 space-y-2">
                          <div className="flex items-center gap-2"><Check className="h-4 w-4" /> Arquivar 5 stories antigos</div>
                          <div className="flex items-center gap-2"><Check className="h-4 w-4" /> Editar legenda em 3 posts</div>
                          <div className="flex items-center gap-2"><Check className="h-4 w-4" /> Remover 4 tweets impulsivos</div>
                        </CardContent>
                      </Card>
                    </div>
                    <div className="text-white/70">*Você mantém controle total. Nada é removido sem sua aprovação.</div>
                  </div>
                </DialogContent>
              </Dialog>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-6 flex items-center gap-3 text-xs text-white/60">
              <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-200 border-emerald-500/30">LGPD Ready</Badge>
              <Badge variant="secondary" className="bg-indigo-500/20 text-indigo-200 border-indigo-500/30">IA Assistida</Badge>
              <Badge variant="secondary" className="bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-500/30">Sem Senhas</Badge>
            </motion.div>
          </motion.div>

          {/* Mock visual */}
          <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }}
            className="relative">
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-4 shadow-2xl">
              <div className="h-8 w-24 rounded-full bg-white/10 mb-4" />
              <div className="space-y-3">
                {[1,2,3,4,5].map((i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-black/20 border border-white/10">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-400 to-fuchsia-400" />
                    <div className="flex-1">
                      <div className="h-3 w-40 bg-white/20 rounded mb-2" />
                      <div className="h-2 w-full bg-white/10 rounded" />
                    </div>
                    <Badge className="bg-amber-500/20 text-amber-200 border-amber-500/30">Alerta</Badge>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -top-6 -right-6 rotate-6">
              <Badge className="bg-indigo-600 text-white shadow-lg">Demo</Badge>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Como funciona */}
      <section id="como-funciona" className="mx-auto max-w-7xl px-4 py-16">
        <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Conecte suas redes", desc: "Integração segura com Instagram, X/Twitter, Facebook e LinkedIn.", icon: <Globe className="h-6 w-6" /> },
            { title: "IA analisa riscos", desc: "Texto, imagens e interações recebem uma análise contextual.", icon: <Sparkles className="h-6 w-6" /> },
            { title: "Relatório acionável", desc: "Recomendações claras para remover, editar ou arquivar.", icon: <Check className="h-6 w-6" /> },
          ].map((item, i) => (
            <motion.div variants={fadeUp} key={i} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="h-10 w-10 grid place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 mb-4">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-white/70 mt-1">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Por que usar */}
      <section id="por-que" className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle>Por que usar o FiltroSocial?</CardTitle>
              <CardDescription className="text-white/70">Benefícios práticos para sua reputação digital.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-white/85">
              {[
                "Evite constrangimentos em entrevistas",
                "Proteja sua reputação online",
                "Limpeza com inteligência artificial",
                "Dados protegidos e sob seu controle",
              ].map((b, i) => (
                <div key={i} className="flex items-center gap-3"><Check className="h-4 w-4" /> {b}</div>
              ))}
            </CardContent>
          </Card>
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle>Confiável por profissionais</CardTitle>
              <CardDescription className="text-white/70">Recrutadores, consultores e pais.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3 text-sm text-white/80">
              <div className="p-3 rounded-xl bg-black/20 border border-white/10 flex items-center gap-2"><Users className="h-4 w-4"/> RH & Recrutadores</div>
              <div className="p-3 rounded-xl bg-black/20 border border-white/10 flex items-center gap-2"><Shield className="h-4 w-4"/> Escolas & Famílias</div>
              <div className="p-3 rounded-xl bg-black/20 border border-white/10 flex items-center gap-2"><Star className="h-4 w-4"/> Autônomos & Creators</div>
              <div className="p-3 rounded-xl bg-black/20 border border-white/10 flex items-center gap-2"><Mail className="h-4 w-4"/> Consultorias & Agências</div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Planos e Preços */}
      <section id="planos" className="mx-auto max-w-7xl px-4 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold">Planos e Preços</h2>
          <p className="text-white/70 mt-2">Comece grátis e evolua conforme sua necessidade.</p>
        </div>
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              name: "Gratuito",
              price: "R$0",
              features: ["1 rede social", "10 posts analisados", "Relatório simples"],
              cta: "Começar Grátis",
              highlighted: false,
            },
            {
              name: "Padrão",
              price: "R$19/mês",
              features: ["3 redes", "100 posts", "Relatório completo"],
              cta: "Assinar",
              highlighted: false,
            },
            {
              name: "Premium",
              price: "R$49/mês",
              features: ["Redes ilimitadas", "Alertas em tempo real", "Suporte prioritário"],
              cta: "Assinar Premium",
              highlighted: true,
            },
            {
              name: "Familiar",
              price: "R$79/mês",
              features: ["Até 4 perfis", "Monitoramento contínuo", "Painel compartilhado"],
              cta: "Assinar",
              highlighted: false,
            },
          ].map((p, i) => (
            <Card key={i} className={`relative overflow-hidden border-white/10 ${p.highlighted ? "bg-gradient-to-br from-indigo-600/30 to-fuchsia-600/20" : "bg-white/5"}`}>
              {p.highlighted && (
                <Badge className="absolute right-3 top-3 bg-amber-500 text-black">Mais popular</Badge>
              )}
              <CardHeader>
                <CardTitle className="text-xl">{p.name}</CardTitle>
                <CardDescription className="text-white/80">{p.price}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <ul className="space-y-2 text-sm text-white/80">
                  {p.features.map((f, idx) => (
                    <li key={idx} className="flex items-center gap-2"><Check className="h-4 w-4"/> {f}</li>
                  ))}
                </ul>
                <Button className="w-full bg-indigo-500 hover:bg-indigo-400 mt-4">{p.cta}</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Depoimentos */}
      <section id="depoimentos" className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { quote: "Limpei meu histórico e fui contratado logo depois.", name: "Ana Paula", city: "São Paulo" },
            { quote: "Evitei um problemão no trabalho por causa de um post antigo.", name: "Ricardo", city: "Belo Horizonte" },
          ].map((d, i) => (
            <Card key={i} className="bg-white/5 border-white/10">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-500 to-fuchsia-500"><Quote className="h-5 w-5"/></div>
                  <div>
                    <p className="text-white/90">“{d.quote}”</p>
                    <p className="mt-2 text-sm text-white/60">— {d.name}, {d.city}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Segurança */}
      <section id="seguranca" className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "LGPD Compliance", desc: "Coleta mínima de dados com consentimento explícito.", icon: <Shield className="h-6 w-6"/> },
            { title: "Sem Senhas", desc: "OAuth oficial — você autoriza, nós não armazenamos senhas.", icon: <Lock className="h-6 w-6"/> },
            { title: "Controle Total", desc: "Nada é removido sem sua aprovação explícita.", icon: <Check className="h-6 w-6"/> },
          ].map((s, i) => (
            <Card key={i} className="bg-white/5 border-white/10">
              <CardHeader>
                <div className="h-10 w-10 grid place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 mb-2">
                  {s.icon}
                </div>
                <CardTitle className="text-lg">{s.title}</CardTitle>
                <CardDescription className="text-white/70">{s.desc}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-10 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-white/70 grid md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500" />
              <span className="font-semibold">FiltroSocial</span>
            </div>
            <p>© 2025 FiltroSocial. Todos os direitos reservados.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-white">Empresa</p>
              <a href="#" className="block hover:text-white">Sobre</a>
              <a href="#" className="block hover:text-white">Termos</a>
              <a href="#" className="block hover:text-white">Privacidade</a>
            </div>
            <div className="space-y-2">
              <p className="text-white">Ajuda</p>
              <a href="#" className="block hover:text-white">Contato</a>
              <a href="#" className="block hover:text-white">FAQ</a>
            </div>
          </div>
          <div>
            <p className="text-white mb-2">Receba novidades</p>
            <div className="flex gap-2">
              <input placeholder="Seu e-mail" className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-indigo-500" />
              <Button className="bg-indigo-500 hover:bg-indigo-400">Inscrever</Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
