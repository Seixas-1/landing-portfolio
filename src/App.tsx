import { useEffect, useState } from "react";
import ContactForm from "./ContactForm";

const REPO = "https://github.com/Seixas-1/landing-portfolio";
const ASPM_REPO = "https://github.com/Seixas-1/aspm-com-ia";
const SECURAPY_REPO = "https://github.com/Seixas-1/securapy-platform-coding-security-fiap";
const YEAR = new Date().getFullYear();

const STACK = ["React", "TypeScript", "Vite", "Node.js", "Supabase", "PostgreSQL", "SQL", "RLS", "REST APIs", "QA", "Git"];

const CHECKLIST = [
  "RLS: o visitante só envia dados, nunca lê",
  "Validação no banco, não só na tela",
  "Cabeçalhos de segurança (CSP)",
  "Teste com a chave pública antes de entregar",
  "Relatório do que foi verificado",
];

const SKILLS = [
  {
    area: "Front-end",
    text: "Interfaces rápidas, responsivas e acessíveis.",
    chips: ["React", "TypeScript", "Vite", "HTML e CSS", "Formulários e validação"],
  },
  {
    area: "Back-end e dados",
    text: "Banco, login e APIs que sustentam o seu produto.",
    chips: ["Node.js", "PostgreSQL e SQL", "Supabase Auth", "Realtime e Storage", "Edge Functions", "APIs REST"],
  },
  {
    area: "QA e testes",
    text: "Achar o erro antes do seu cliente achar.",
    chips: ["Testes de sistema", "Validação de qualidade", "Reprodução de bugs", "Teste de fluxos"],
  },
  {
    area: "Segurança de aplicações",
    text: "Dados protegidos desde o desenho do app.",
    chips: ["RLS e permissões", "Validação no banco", "CSP e cabeçalhos", "2FA", "Revisão de riscos"],
  },
  {
    area: "IA e chatbots",
    text: "Protótipos de chat com IA prontos para validar a ideia.",
    chips: ["Chat com IA", "Painel administrativo", "Interface pública do chat"],
  },
];

const SERVICES = [
  {
    n: "01",
    title: "Landing page em React",
    text: "Página responsiva, com formulário de contato que guarda os leads no banco de dados e publicação no ar.",
    items: ["Até 5 seções", "SEO básico", "Formulário com Supabase", "Teste no celular e no PC"],
  },
  {
    n: "02",
    title: "Backend com Supabase",
    text: "Login, tabelas e regras de acesso por usuário (RLS) configurados do jeito certo, para o app não vazar dados.",
    items: ["Autenticação por e-mail", "Tabelas e relacionamentos", "Regras de acesso (RLS)", "Armazenamento de arquivos"],
  },
  {
    n: "03",
    title: "Correção de bugs e novas funcionalidades",
    text: "Seu app em React já existe e travou? Eu leio o código, acho o problema e explico o que foi feito.",
    items: ["Diagnóstico antes do preço", "Correção com teste", "Explicação do que mudou", "Funcionalidades pequenas"],
  },
  {
    n: "04",
    title: "Revisão de segurança de app Supabase",
    text: "App feito às pressas ou com ferramentas de IA? Eu reviso permissões e RLS, testo o que um visitante consegue ler ou alterar e entrego um relatório com os riscos por prioridade. Não é um pentest completo.",
    items: ["Revisão de RLS e permissões", "Teste com a chave pública", "Chaves e variáveis de ambiente", "Relatório priorizado"],
  },
];

const STEPS = [
  { n: "1", title: "Alinhamento", text: "Combinamos escopo, prazo e valor antes de começar. Nada de surpresa no meio do caminho." },
  { n: "2", title: "Entrega em etapas", text: "Você acompanha o progresso e dá feedback enquanto o projeto ainda é fácil de ajustar." },
  { n: "3", title: "Teste e entrega", text: "Testo antes de entregar e explico como tudo funciona." },
];

const FAQ = [
  {
    q: "Quanto tempo leva um projeto?",
    a: "Trabalho com projetos de escopo fechado, com prazo combinado de 1 a 2 semanas. Se o seu for maior, a gente divide em etapas menores.",
  },
  {
    q: "Como funciona o orçamento?",
    a: "Você conta o que precisa pelo formulário. Eu respondo com algumas perguntas rápidas e uma estimativa de prazo e valor. O preço final só fecha depois que o escopo estiver claro.",
  },
  {
    q: "E o pagamento?",
    a: "Valor e forma de pagamento são combinados antes de começar. Quando o contrato é feito por uma plataforma como Workana, Fiverr ou 99Freelas, o pagamento passa por ela.",
  },
  {
    q: "Você mexe em um site ou app que já existe?",
    a: "Sim. Corrijo bugs e crio funcionalidades pequenas em projetos React e Supabase existentes. Primeiro eu leio o código e só depois falo de prazo e valor.",
  },
  {
    q: "Você faz revisão de segurança?",
    a: "Faço revisão focada em apps React e Supabase: permissões, RLS, chaves e o que um visitante consegue ler ou alterar. É uma revisão com relatório, não um pentest completo e não substitui uma auditoria especializada.",
  },
  {
    q: "O que acontece com os dados que eu enviar no formulário?",
    a: "Eles são usados só para responder ao seu contato. Está tudo explicado na política de privacidade, no fim da página.",
  },
];

// Para incluir outra rede: acrescente { label, href, path } aqui (path = caminho do ícone em viewBox 24x24).
const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/enzoseixas/",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/enzoseixas_",
    path: "M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z",
  },
  {
    label: "GitHub",
    href: "https://github.com/Seixas-1",
    path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    // Se a janela for alargada com o menu aberto, fecha para não ficar "preso" aberto.
    const mq = window.matchMedia("(min-width: 761px)");
    const onMq = () => setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="nav">
        <div className="wrap nav-in">
          <a href="#topo" className="brand" aria-label="Enzo Seixas, voltar ao topo" onClick={closeMenu}>
            Enzo <span>Seixas</span>
          </a>
          <div className="nav-right">
            <nav id="menu-principal" aria-label="Principal" className={menuOpen ? "open" : ""}>
              <a href="#servicos" onClick={closeMenu}>Serviços</a>
              <a href="#habilidades" onClick={closeMenu}>Habilidades</a>
              <a href="#processo" onClick={closeMenu}>Como trabalho</a>
              <a href="#projetos" onClick={closeMenu}>Projetos</a>
              <a href="#faq" onClick={closeMenu}>FAQ</a>
              <a href="#contato" className="btn small" onClick={closeMenu}>
                Pedir orçamento
              </a>
            </nav>
            <ul className="socials" aria-label="Redes sociais">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
                    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
                      <path fill="currentColor" d={s.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="menu-btn"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              aria-controls="menu-principal"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main id="topo">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <p className="eyebrow">Enzo Seixas · Web, QA e segurança de aplicações</p>
              <h1>
                Sites e sistemas web <span className="hl">sob medida</span>, com React e Supabase.
              </h1>
              <p className="lead">
                Landing pages, painéis, backend com login e regras de segurança, testes e revisão
                de apps. Projetos de escopo fechado, com prazo e valor combinados antes de começar.
              </p>
              <div className="cta">
                <a href="#contato" className="btn">
                  Pedir orçamento
                </a>
                <a href={REPO} className="btn ghost" target="_blank" rel="noopener noreferrer">
                  Ver código no GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <aside className="panel" aria-label="Checklist padrão de cada entrega">
              <p className="panel-title">Checklist padrão em cada entrega</p>
              <ul>
                {CHECKLIST.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p className="panel-foot">Escopo, prazo e valor combinados antes de começar.</p>
            </aside>
          </div>
          <div className="marquee" aria-label="Tecnologias que eu uso">
            <ul className="track">
              {[...STACK, ...STACK].map((s, i) => (
                <li key={i} aria-hidden={i >= STACK.length}>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="servicos" className="section">
          <div className="wrap">
            <p className="kicker">Serviços</p>
            <h2>O que eu faço</h2>
            <div className="grid">
              {SERVICES.map((p) => (
                <article key={p.title} className="card">
                  <span className="idx">{p.n}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <ul>
                    {p.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="habilidades" className="section dim">
          <div className="wrap">
            <p className="kicker">Habilidades</p>
            <h2>O que eu domino</h2>
            <div className="skills">
              {SKILLS.map((s) => (
                <article key={s.area} className="skill">
                  <h3>{s.area}</h3>
                  <p>{s.text}</p>
                  <ul className="chips">
                    {s.chips.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </article>
              ))}
              <article className="skill more">
                <h3>Precisa de outra coisa?</h3>
                <p>
                  Me conta o que você precisa. Se não for a minha área, eu digo na hora, em vez de
                  prometer o que não entrego.
                </p>
                <a href="#contato" className="btn ghost small">
                  Falar comigo
                </a>
              </article>
            </div>
          </div>
        </section>

        <section id="processo" className="section light">
          <div className="wrap">
            <p className="kicker">Processo</p>
            <h2>Como eu trabalho</h2>
            <ol className="steps">
              {STEPS.map((s) => (
                <li key={s.n}>
                  <span className="num">{s.n}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="note">
              Trabalho com disponibilidade de algumas horas por semana, por isso prefiro projetos
              de escopo fechado, com prazo combinado de 1 a 2 semanas.
            </p>
          </div>
        </section>

        <section id="projetos" className="section">
          <div className="wrap">
            <p className="kicker">Projetos</p>
            <h2>Trabalho público</h2>
            <div className="projects">
              <article className="project">
                <p className="tag">Portfólio</p>
                <h3>Esta landing page</h3>
                <p>
                  A página que você está vendo: React e TypeScript no front-end, formulário que
                  grava no Supabase com regras de acesso (RLS), validação no banco, política de
                  privacidade e cabeçalhos de segurança (CSP).
                </p>
                <ul className="chips">
                  <li>React</li>
                  <li>TypeScript</li>
                  <li>Supabase</li>
                  <li>RLS</li>
                  <li>Cloudflare Pages</li>
                </ul>
                <a href={REPO} className="btn" target="_blank" rel="noopener noreferrer">
                  Ver código <span aria-hidden="true">↗</span>
                </a>
              </article>
              <article className="project">
                <p className="tag">FIAP · Equipe de 5</p>
                <h3>ASPM com IA</h3>
                <p>
                  Plataforma que reúne os alertas de três scanners (Bandit, Trivy e OWASP ZAP),
                  normaliza tudo e usa 3 agentes de IA para dar nota de risco, explicar a falha e
                  sugerir a correção. Minha parte: o pipeline em Python, a API em FastAPI, a
                  interface web, o suporte a modelo local e o guia de instalação.
                </p>
                <ul className="chips">
                  <li>Python</li>
                  <li>FastAPI</li>
                  <li>Bandit</li>
                  <li>Trivy</li>
                  <li>OWASP ZAP</li>
                  <li>IA</li>
                </ul>
                <p className="fine">
                  Inclui um app vulnerável de propósito, só para os scanners terem o que achar.
                </p>
                <a href={ASPM_REPO} className="btn" target="_blank" rel="noopener noreferrer">
                  Ver código <span aria-hidden="true">↗</span>
                </a>
              </article>
              <article className="project">
                <p className="tag">FIAP · Projeto acadêmico</p>
                <h3>SecuraPy, SIEM em Python</h3>
                <p>
                  Recebe logs de autenticação, firewall e web e detecta brute force, port scan e
                  IPs em lista de bloqueio. API REST em Flask com JWT, MongoDB e MySQL, 155 testes
                  automatizados e Docker. Minha parte: o núcleo do sistema e a persistência dos
                  dados.
                </p>
                <ul className="chips">
                  <li>Python</li>
                  <li>Flask</li>
                  <li>JWT</li>
                  <li>MongoDB</li>
                  <li>MySQL</li>
                  <li>pytest</li>
                  <li>Docker</li>
                </ul>
                <a href={SECURAPY_REPO} className="btn" target="_blank" rel="noopener noreferrer">
                  Ver código <span aria-hidden="true">↗</span>
                </a>
              </article>
              <article className="project next">
                <p className="tag">Próximo</p>
                <h3>O seu projeto pode ser o próximo</h3>
                <p>
                  Os sistemas de clientes em que já trabalhei não são públicos. Por isso, aqui só
                  mostro o que posso mostrar. Conte o que você precisa e eu respondo com prazo e
                  valor.
                </p>
                <a href="#contato" className="btn ghost">
                  Pedir orçamento
                </a>
              </article>
            </div>
          </div>
        </section>

        <section id="faq" className="section light">
          <div className="wrap split">
            <div className="head">
              <p className="kicker">Dúvidas</p>
              <h2>Perguntas frequentes</h2>
              <p className="side-note">
                Não achou a sua dúvida? Pergunte pelo <a href="#contato">formulário de contato</a>.
              </p>
            </div>
            <div className="faq">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" className="section">
          <div className="wrap split">
            <div className="head">
              <p className="kicker">Contato</p>
              <h2>Vamos conversar sobre o seu projeto</h2>
              <p className="lead small">
                Conte o que você precisa. Respondo com perguntas rápidas e uma estimativa de prazo
                e valor.
              </p>
              <ul className="facts">
                <li>Escopo, prazo e valor combinados antes de começar</li>
                <li>Resposta em até 2 dias úteis</li>
                <li>Seus dados servem só para responder ao contato</li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </section>

        <section id="privacidade" className="section dim">
          <div className="wrap split privacy">
            <div className="head">
              <h2>Política de privacidade</h2>
              <p className="side-note">
                Veja como os dados desta página são tratados, conforme a Lei Geral de Proteção de
                Dados (LGPD). Atualizada em 18/11/2026.
              </p>
            </div>
            <div className="body">
            <h3>Quem é o responsável</h3>
            <p>
              Enzo Parada Seixas, pessoa física, responsável pelo tratamento dos dados enviados
              nesta página. Contato: pelo formulário de contato desta página.
            </p>
            <h3>Quais dados</h3>
            <p>
              Nome, e-mail, tipo de serviço escolhido e a mensagem que você escrever. Ao abrir a
              página, o provedor de hospedagem também recebe dados técnicos de conexão, como o
              endereço IP, necessários para entregar o site.
            </p>
            <h3>Para quê</h3>
            <p>
              Somente para responder ao seu contato e, se você quiser, combinar um orçamento. Não
              uso seus dados para propaganda e não os vendo.
            </p>
            <h3>Base legal</h3>
            <p>
              Seu consentimento, dado ao enviar o formulário, e os procedimentos preliminares de
              um possível contrato, quando você pede um orçamento.
            </p>
            <h3>Com quem os dados são tratados</h3>
            <p>
              Supabase (banco de dados, na região de São Paulo), Resend (envio do aviso por
              e-mail para mim quando você escreve, e pode processar dados fora do Brasil) e
              Cloudflare (hospedagem do site). Esses provedores tratam os dados em meu nome. Não
              vendo seus dados nem os uso para propaganda. Esta página não usa cookies nem
              ferramentas de análise ou rastreamento.
            </p>
            <h3>Por quanto tempo</h3>
            <p>
              Por até 6 meses após o último contato, ou antes disso, se você pedir a exclusão.
            </p>
            <h3>Seus direitos</h3>
            <p>
              Você pode pedir confirmação do tratamento, acesso, correção, anonimização, bloqueio
              ou eliminação, portabilidade, informação sobre com quem os dados são compartilhados
              e a revogação do consentimento, a qualquer momento. Envie o pedido pelo formulário
              acima, escolhendo "Outro" e escrevendo "Privacidade" no começo da mensagem.
              Respondo em até 15 dias. Se achar que seus dados foram mal tratados, você também
              pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).
            </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap foot-in">
          <p>© {YEAR} Enzo Seixas · Feito com React, TypeScript e Supabase</p>
          <p>
            <a href="#privacidade">Privacidade</a>
            <a href={REPO} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
