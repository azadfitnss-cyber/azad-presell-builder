const steps = [
  { number: "01", title: "Adicionar produto", description: "Informe a página oficial e o HopLink, ou comece apenas pelo HopLink." },
  { number: "02", title: "Organizar informações", description: "Revise os dados e materiais autorizados antes de criar o conteúdo." },
  { number: "03", title: "Criar presell", description: "Prepare uma página editorial original, com revisão humana antes da publicação." },
];

export default function Home() {
  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="AZAD Presell Builder">
          <span className="brand-mark">A</span>
          <span>AZAD <b>PRESELL BUILDER</b></span>
        </a>
        <span className="status"><i /> AMBIENTE DE DESENVOLVIMENTO</span>
      </header>

      <section className="hero">
        <div className="eyebrow">PLATAFORMA EDITORIAL INTELIGENTE</div>
        <h1>Transforme ofertas em<br /><em>experiências editoriais.</em></h1>
        <p className="intro">Crie presells originais para suas campanhas de afiliados, com organização de fontes, revisão humana e foco em conversão responsável.</p>
        <div className="hero-actions">
          <a className="primary" href="#comecar">Começar um projeto <span>↗</span></a>
          <a className="secondary" href="#como-funciona">Como funciona</a>
        </div>
        <div className="hero-rule"><span>AZAD / PERFORMANCE STUDIO</span><span>BUILD 0.1.0</span></div>
      </section>

      <section className="workspace" id="comecar">
        <div className="section-heading">
          <div><div className="eyebrow">SEU ESPAÇO DE TRABALHO</div><h2>Projetos</h2></div>
          <span className="counter">01 / PRIMEIRO PROJETO</span>
        </div>
        <article className="project-card">
          <div className="project-icon">P</div>
          <div className="project-copy"><div className="project-label">PROJETO DE HOMOLOGAÇÃO</div><h3>ProstaVive</h3><p>Primeiro fluxo de validação do AZAD Presell Builder.</p></div>
          <span className="draft">RASCUNHO</span>
        </article>
        <div className="notice"><span>✳</span><p><b>Próxima etapa:</b> conectar a entrada de dados do produto e preparar o primeiro rascunho editorial. Nenhuma página será publicada sem revisão.</p></div>
      </section>

      <section className="how" id="como-funciona">
        <div className="eyebrow">FLUXO DE TRABALHO</div><h2>Da oferta à página editorial.</h2>
        <div className="steps">{steps.map((step) => <article className="step" key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.description}</p></article>)}</div>
      </section>

      <footer><span>AZAD PRESSELL BUILDER</span><span>© 2027 AZAD COMPANY</span></footer>
    </main>
  );
}
