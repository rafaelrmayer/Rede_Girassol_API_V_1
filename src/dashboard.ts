export const DASHBOARD_HTML = String.raw`<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#173b32">
  <title>Rede Girassol · Painel</title>
  <style>
    [hidden] {display:none !important;}
    :root {
      --green-950: #142f29;
      --green-900: #173b32;
      --green-800: #245247;
      --green-700: #326b5b;
      --green-100: #e9f1ec;
      --green-50: #f4f7f3;
      --gold: #d8ad4f;
      --gold-soft: #f8f0dc;
      --ink: #24312c;
      --muted: #69766f;
      --line: #e1e8e2;
      --paper: #fbfcf9;
      --white: #ffffff;
      --danger: #a33f36;
      --danger-bg: #fbefed;
      --shadow: 0 12px 34px rgba(20, 47, 41, .07);
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { margin: 0; color: var(--ink); background: var(--paper); min-height: 100vh; }
    button, input, select { font: inherit; }
    button:focus-visible, input:focus-visible, select:focus-visible, a:focus-visible {
      outline: 3px solid #c18e2c; outline-offset: 3px;
    }
    .app { display: grid; grid-template-columns: 252px minmax(0, 1fr); min-height: 100vh; }
    .sidebar {
      background: var(--green-950); color: #edf4ef; padding: 28px 18px;
      display: flex; flex-direction: column; gap: 30px;
    }
    .brand { display: flex; gap: 12px; align-items: center; padding: 0 10px; }
    .brand-mark {
      width: 42px; height: 42px; border-radius: 14px; display: grid; place-items: center;
      color: var(--green-950); background: var(--gold); font-size: 24px;
    }
    .brand-name { margin: 0; font-size: 17px; font-weight: 750; letter-spacing: -.03em; }
    .brand-sub { margin: 3px 0 0; color: #b8cbc1; font-size: 11px; letter-spacing: .08em; text-transform: uppercase; }
    .nav-label { margin: 0 10px 9px; color: #9eb5aa; font-size: 10px; font-weight: 700; letter-spacing: .13em; text-transform: uppercase; }
    .nav { display: grid; gap: 5px; }
    .nav button {
      border: 0; background: transparent; color: #d5e1da; text-align: left;
      display: flex; align-items: center; gap: 12px; padding: 12px 13px;
      border-radius: 11px; cursor: pointer; font-size: 13px; font-weight: 550;
    }
    .nav button:hover { background: rgba(255,255,255,.08); color: white; }
    .nav button[aria-current="page"] { background: #2b5549; color: white; box-shadow: inset 3px 0 var(--gold); }
    .nav-icon { width: 19px; text-align: center; font-size: 16px; }
    .sidebar-foot { margin-top: auto; border-top: 1px solid rgba(255,255,255,.14); padding: 17px 10px 0; color: #a9beb3; font-size: 11px; line-height: 1.6; }
    .sidebar-foot strong { display: block; color: #f2f6f2; font-size: 12px; margin-bottom: 3px; }
    main { min-width: 0; padding: 30px clamp(18px, 4vw, 54px) 56px; }
    .topbar { display: flex; align-items: center; justify-content: space-between; gap: 18px; margin-bottom: 34px; }
    .eyebrow { margin: 0 0 7px; color: var(--green-700); font-size: 11px; font-weight: 750; letter-spacing: .12em; text-transform: uppercase; }
    h1 { margin: 0; color: var(--green-950); font-size: clamp(25px, 3vw, 34px); line-height: 1.15; letter-spacing: -.045em; }
    .top-actions { display: flex; align-items: center; gap: 10px; }
    .api-pill { display: inline-flex; align-items: center; gap: 8px; padding: 9px 12px; border: 1px solid var(--line); background: var(--white); border-radius: 999px; color: var(--muted); font-size: 12px; white-space: nowrap; }
    .dot { width: 8px; height: 8px; border-radius: 50%; background: #aab5ae; }
    .dot.ok { background: #2f946c; box-shadow: 0 0 0 3px #e5f3eb; }
    .dot.fail { background: var(--danger); box-shadow: 0 0 0 3px #f8e7e5; }
    .refresh {
      display: inline-flex; align-items: center; gap: 8px; border: 1px solid var(--line);
      background: white; color: var(--green-900); border-radius: 10px; padding: 10px 13px; text-decoration: none;
      cursor: pointer; font-size: 12px; font-weight: 700;
    }
    .refresh:hover { background: var(--green-50); }
    .intro { margin: 0 0 24px; max-width: 750px; color: var(--muted); line-height: 1.65; font-size: 14px; }
    .section-head { display: flex; align-items: end; justify-content: space-between; gap: 16px; margin: 30px 0 14px; }
    .section-head h2 { margin: 0; color: var(--green-950); font-size: 17px; letter-spacing: -.02em; }
    .section-head p { margin: 5px 0 0; color: var(--muted); font-size: 12px; }
    .cards { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 14px; }
    .metric, .panel, .source-card { background: var(--white); border: 1px solid var(--line); border-radius: 16px; box-shadow: var(--shadow); }
    .metric { padding: 19px; min-height: 142px; }
    .metric-top { display: flex; justify-content: space-between; gap: 12px; color: var(--muted); font-size: 12px; }
    .metric-icon { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 11px; background: var(--green-100); color: var(--green-800); font-size: 17px; }
    .metric-value { margin: 16px 0 4px; color: var(--green-950); font-size: 30px; line-height: 1; font-weight: 760; letter-spacing: -.05em; }
    .metric-note { color: var(--muted); font-size: 11px; }
    .notice { display: flex; align-items: flex-start; gap: 12px; padding: 15px 17px; margin-top: 18px; border: 1px solid #eadbb9; border-radius: 13px; background: #fcf8ed; color: #67542d; font-size: 12px; line-height: 1.6; }
    .notice strong { color: #4c3d20; }
    .notice-icon { font-size: 17px; }
    .panel { padding: 20px; }
    .panel-title { margin: 0 0 4px; font-size: 14px; color: var(--green-950); }
    .panel-copy { margin: 0; color: var(--muted); font-size: 12px; line-height: 1.6; }
    .source-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 14px; }
    .source-card { padding: 18px; display: flex; flex-direction: column; gap: 10px; }
    .source-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .source-name { margin: 0; color: var(--green-950); font-size: 14px; font-weight: 750; }
    .status-tag { display: inline-block; border-radius: 999px; padding: 5px 8px; background: var(--gold-soft); color: #775b1e; font-size: 10px; font-weight: 750; white-space: nowrap; }
    .source-link { color: var(--green-700); font-size: 12px; font-weight: 700; text-decoration: none; }
    .source-link:hover { text-decoration: underline; }
    .view { display: none; }
    .view.active { display: block; }
    .toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 18px 0 14px; }
    .search-wrap { position: relative; flex: 1 1 260px; max-width: 470px; }
    .search-wrap input, .search-wrap select {
      width: 100%; min-height: 42px; border: 1px solid var(--line); border-radius: 10px;
      background: white; padding: 0 13px 0 38px; color: var(--ink); font-size: 13px;
    }
    .search-symbol { position: absolute; left: 13px; top: 11px; color: #87938c; }
    .search-btn { border: 0; min-height: 42px; padding: 0 17px; border-radius: 10px; background: var(--green-800); color: white; font-size: 12px; font-weight: 700; cursor: pointer; }
    .search-btn:hover { background: var(--green-950); }
    .table-panel { overflow: hidden; }
    .table-meta { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 14px 18px; border-bottom: 1px solid var(--line); color: var(--muted); font-size: 11px; }
    .pager { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 18px; border-top: 1px solid var(--line); font-size: 12px; }
    button:disabled { opacity: .5; cursor: default; }
    .table-scroll { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; min-width: 620px; text-align: left; }
    th { padding: 12px 15px; color: #718078; background: #f8faf7; font-size: 10px; font-weight: 750; letter-spacing: .07em; text-transform: uppercase; white-space: nowrap; }
    td { padding: 13px 15px; border-top: 1px solid #edf1ed; color: #435149; font-size: 12px; vertical-align: top; }
    td.primary { color: var(--green-950); font-weight: 700; }
    .empty { padding: 38px 20px; text-align: center; color: var(--muted); font-size: 13px; line-height: 1.6; }
    .empty strong { display: block; color: var(--green-950); margin-bottom: 5px; font-size: 14px; }
    .error { padding: 14px 16px; margin: 12px 0; border: 1px solid #efd1ce; border-radius: 11px; background: var(--danger-bg); color: var(--danger); font-size: 12px; line-height: 1.5; }
    .muted { color: var(--muted); }
    .about-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 14px; }
    .about-card { padding: 20px; }
    .about-card h3 { margin: 0 0 8px; color: var(--green-950); font-size: 14px; }
    .about-card p { margin: 0; color: var(--muted); font-size: 12px; line-height: 1.7; }
    .footer { margin-top: 35px; padding-top: 18px; border-top: 1px solid var(--line); color: #87938c; font-size: 11px; line-height: 1.7; }
    .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
    @media (max-width: 900px) {
      .app { grid-template-columns: 205px minmax(0,1fr); }
      .cards { grid-template-columns: repeat(2, minmax(0,1fr)); }
      .cards .metric:last-child { grid-column: span 2; }
    }
    @media (max-width: 680px) {
      .app { display: block; }
      .sidebar { padding: 13px 14px 10px; gap: 14px; }
      .brand { padding: 0 3px; }
      .brand-mark { width: 36px; height: 36px; }
      .nav-label, .sidebar-foot { display: none; }
      .nav { display: flex; overflow-x: auto; padding-bottom: 3px; }
      .nav button { flex: 0 0 auto; padding: 9px 11px; font-size: 11px; }
      main { padding: 24px 16px 42px; }
      .topbar { align-items: flex-start; margin-bottom: 25px; }
      .top-actions { flex-direction: column; align-items: flex-end; }
      .api-pill { font-size: 10px; padding: 7px 9px; }
      .refresh { padding: 8px 10px; }
      .cards, .source-grid, .about-grid { grid-template-columns: 1fr; }
      .cards .metric:last-child { grid-column: auto; }
      .metric { min-height: 118px; }
      .section-head { align-items: flex-start; flex-direction: column; }
    }
    @media (max-width: 380px) {
      .topbar { flex-direction: column; }
      .top-actions { flex-direction: row; flex-wrap: wrap; align-items: center; }
    }
    .table-scroll:focus-visible { outline: 3px solid #c18e2c; outline-offset: -3px; }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; animation-duration: .01ms !important; }
    }
  </style>
</head>
<body>
  <div class="app">
    <aside class="sidebar" aria-label="Navegação principal">
      <div class="brand">
        <div class="brand-mark" aria-hidden="true">✿</div>
        <div><p class="brand-name">Rede Girassol</p><p class="brand-sub">Informação e cuidado</p></div>
      </div>
      <div>
        <p class="nav-label">Painel</p>
        <nav class="nav" aria-label="Seções do painel">
          <button type="button" data-view="overview" aria-current="page"><span class="nav-icon" aria-hidden="true">⌂</span>Visão geral</button>
          <button type="button" data-view="places"><span class="nav-icon" aria-hidden="true">✚</span>Estabelecimentos</button>
          <button type="button" data-view="guide"><span class="nav-icon" aria-hidden="true">?</span>Encontre apoio</button>
          <button type="button" data-view="autism"><span class="nav-icon" aria-hidden="true">☀</span>Autismo e apoio</button>
          <button type="button" data-view="rehabilitation"><span class="nav-icon" aria-hidden="true">◎</span>Reabilitação</button>
          <button type="button" data-view="operators" id="operatorsNav" hidden><span class="nav-icon" aria-hidden="true">▦</span>Operadoras ANS</button>
          <button type="button" data-view="plans" id="plansNav" hidden><span class="nav-icon" aria-hidden="true">▤</span>Planos ANS</button>
          <button type="button" data-view="sources"><span class="nav-icon" aria-hidden="true">◎</span>Fontes e transparência</button>
        </nav>
      </div>
      <div class="sidebar-foot"><strong>Rafael Ricardo Mayer</strong>Projeto independente em desenvolvimento.<br>Versão de interface 0.1</div>
    </aside>

    <main>
      <header class="topbar">
        <div>
          <p class="eyebrow">Rede Girassol API · Ambiente de desenvolvimento</p>
          <h1 id="viewTitle">Visão geral</h1>
        </div>
        <div class="top-actions">
          <div class="api-pill" role="status" aria-live="polite"><span class="dot" id="apiDot"></span><span id="apiStatus">Consultando API…</span></div>
          <a class="refresh" href="/docs">Documentação</a>
          <button class="refresh" id="refreshAll" type="button"><span aria-hidden="true">↻</span> Atualizar</button>
        </div>
      </header>

      <section class="view active" id="overviewView" aria-labelledby="viewTitle">
        <p class="intro">Um ponto de consulta para informações públicas de saúde. O painel exibe somente o que a API efetivamente retorna; ausência de registros e falhas de consulta são informadas sem preencher a tela com exemplos.</p>
        <div class="section-head"><div><h2>Resumo da base consultada</h2><p>Quantidade disponível na base atual. Os totais representam os registros importados neste banco; não são a cobertura nacional do CNES. Reabilitação conta observações por modalidade e tipo, não instituições únicas.</p></div></div>
        <div class="cards">
          <article class="metric"><div class="metric-top"><span>Estabelecimentos</span><span class="metric-icon" aria-hidden="true">✚</span></div><div class="metric-value" id="placesCount">—</div><div class="metric-note" id="placesNote">Aguardando consulta à API</div></article>
          <article class="metric"><div class="metric-top"><span>Autismo e apoio</span><span class="metric-icon" aria-hidden="true">▦</span></div><div class="metric-value" id="autismCount">—</div><div class="metric-note" id="autismNote">Aguardando consulta à API</div></article>
          <article class="metric"><div class="metric-top"><span>Observações de reabilitação</span><span class="metric-icon" aria-hidden="true">▤</span></div><div class="metric-value" id="rehabilitationCount">—</div><div class="metric-note" id="rehabilitationNote">Aguardando consulta à API</div></article>
        </div>
        <div class="notice"><span class="notice-icon" aria-hidden="true">ⓘ</span><div><strong>Transparência dos dados.</strong> O cadastro de um estabelecimento no CNES não comprova, por si só, que ele integra a rede credenciada de um plano. O painel não faz essa associação sem evidência específica.</div></div>
        <div class="section-head"><div><h2>Fontes documentadas</h2><p>O estado é informado pela própria API.</p></div></div>
        <div class="source-grid" id="overviewSources"><div class="panel"><p class="panel-copy">Consultando as fontes documentadas…</p></div></div>
      </section>

      <section class="view" id="placesView" aria-labelledby="viewTitle">
        <p class="intro">Consulte estabelecimentos que já estejam cadastrados na base da API. A pesquisa não busca diretamente no CNES; ela consulta os registros disponíveis no banco conectado ao serviço.</p>
        <form class="toolbar" id="placesForm">
          <label class="search-wrap"><span class="sr-only">Pesquisar por nome ou termo</span><span class="search-symbol" aria-hidden="true">⌕</span><input id="placesQuery" type="search" placeholder="Nome do estabelecimento" autocomplete="off"></label>
          <label class="search-wrap"><span class="sr-only">Filtrar por cidade</span><input id="placesCity" type="search" placeholder="Cidade (opcional)" autocomplete="off"></label>
          <label class="search-wrap" style="flex:0 1 110px"><span class="sr-only">Filtrar por UF</span><input id="placesState" type="text" maxlength="2" placeholder="UF" autocomplete="off"></label>
          <button class="search-btn" type="submit">Pesquisar</button>
        </form>
        <div class="panel table-panel"><div class="table-meta"><span id="placesMeta">Aguardando consulta</span><span>Fonte: base atual da API</span></div><div id="placesResults" aria-live="polite"><div class="empty"><strong>Consulta ainda não realizada</strong>Use os filtros para consultar os registros disponíveis.</div></div><nav class="pager" aria-label="Paginação de estabelecimentos"><button class="refresh" type="button" id="placesPrevious" disabled>Anterior</button><span id="placesPage" role="status" aria-live="polite">Aguardando consulta</span><button class="refresh" type="button" id="placesNext" disabled>Próxima</button></nav></div>
      </section>

      <section class="view" id="guideView" aria-labelledby="viewTitle">
        <p class="intro">Encontre orientações curtas sobre acesso a serviços para pessoas autistas. Escolha uma pergunta ou pesquise por palavras.</p>
        <p class="panel-copy">A busca acontece neste navegador. Não informe nomes, diagnósticos individuais ou outros dados pessoais. As orientações vêm de fontes oficiais revisadas; confirme o acesso e a disponibilidade com a rede responsável.</p>
        <div class="toolbar" aria-label="Perguntas prontas">
          <button type="button" class="refresh" data-guide-topic="access">Por onde começar?</button>
          <button type="button" class="refresh" data-guide-topic="children">Apoio para crianças</button>
          <button type="button" class="refresh" data-guide-topic="adults">E para adultos?</button>
          <button type="button" class="refresh" data-guide-topic="caregivers">Apoio aos cuidadores</button>
        </div>
        <form id="guideForm" class="toolbar">
          <label class="search-wrap"><span class="sr-only">Pesquisar orientações</span><input id="guideQuery" type="search" maxlength="300" placeholder="Ex.: como conseguir encaminhamento?" autocomplete="off"></label>
          <button type="submit" class="search-btn">Buscar orientação</button>
          <button type="button" id="guideClear" class="refresh">Limpar</button>
        </form>
        <p class="panel-copy">Piloto com busca por palavras em resumos revisados, sem geração de respostas por IA. Ainda não cobre todas as neurodivergências ou cidades.</p>
        <div id="guideResults" aria-live="polite" aria-busy="false"><p>Escolha uma pergunta para começar.</p></div>
        <button type="button" class="refresh" id="guideServices">Consultar instituições em Autismo e apoio</button>
      </section>

      <section class="view" id="autismView" aria-labelledby="viewTitle">
        <p class="intro">Busque estabelecimentos com atendimento a pessoas autistas descrito em fonte oficial revisada. Confira o público atendido, a data e o encaminhamento informado. A documentação não confirma vagas nem atendimento para todas as idades.</p>
        <form class="toolbar" id="autismForm">
          <label class="search-wrap"><span class="sr-only">Pesquisar atendimento a TEA por estabelecimento</span><input id="autismQuery" type="search" placeholder="Nome do estabelecimento" autocomplete="off"></label>
          <label class="search-wrap"><span class="sr-only">Cidade para atendimento a TEA</span><input id="autismCity" type="search" placeholder="Cidade (opcional)" autocomplete="off"></label>
          <label class="search-wrap" style="flex:0 1 110px"><span class="sr-only">UF para atendimento a TEA</span><input id="autismState" type="text" maxlength="2" placeholder="UF" autocomplete="off"></label>
          <button class="search-btn" type="submit">Pesquisar</button>
        </form>
        <div class="notice"><span class="notice-icon" aria-hidden="true">ⓘ</span><div>Esta busca mostra somente estabelecimentos ligados a uma <strong>fonte explícita sobre atendimento a TEA</strong>, dentro do prazo de revisão. É um catálogo inicial e não exaustivo. Os demais registros estão em Reabilitação e precisam de confirmação específica.</div></div>
        <div class="panel table-panel"><div class="table-meta"><span id="autismMeta">Aguardando consulta</span><span>Fontes oficiais revisadas manualmente</span></div><div id="autismResults" aria-live="polite"><div class="empty"><strong>Consulta ainda não realizada</strong>Pesquise os registros documentados disponíveis.</div></div><nav class="pager" aria-label="Paginação de apoio ao autismo"><button class="refresh" type="button" id="autismPrevious" disabled>Anterior</button><span id="autismPage" role="status" aria-live="polite">Aguardando consulta</span><button class="refresh" type="button" id="autismNext" disabled>Próxima</button></nav></div>
      </section>

      <section class="view" id="rehabilitationView" aria-labelledby="viewTitle">
        <p class="intro">Consulte observações mensais de serviços de reabilitação cadastrados no CNES. Reabilitação intelectual, por si só, não confirma atendimento específico a pessoas autistas. Confira a referência do cadastro e confirme atendimento, agenda e forma de acesso diretamente com o serviço.</p>
        <p class="panel-copy"><a class="source-link" href="https://dadosabertos.saude.gov.br/dataset/cnes_servicos_especializados" target="_blank" rel="noopener noreferrer">Consultar fonte oficial CNES ↗</a></p>
        <form class="toolbar" id="rehabilitationForm">
          <label class="search-wrap"><span class="sr-only">Nome do serviço de reabilitação</span><input id="rehabilitationQuery" type="search" placeholder="Nome do estabelecimento" autocomplete="off"></label>
          <label class="search-wrap"><span class="sr-only">Cidade do cadastro de reabilitação</span><input id="rehabilitationCity" type="search" placeholder="Cidade (opcional)" autocomplete="off"></label>
          <label class="search-wrap" style="flex:0 1 110px"><span class="sr-only">UF do cadastro de reabilitação</span><input id="rehabilitationState" type="text" maxlength="2" placeholder="UF" autocomplete="off"></label>
          <label class="search-wrap"><span class="sr-only">Modalidade de reabilitação</span><select id="rehabilitationClassification"><option value="">Todas as modalidades</option></select></label>
          <label class="search-wrap"><span class="field-description">Referência mensal (opcional)</span><input id="rehabilitationMonth" type="month" aria-label="Referência mensal de reabilitação"></label>
          <button class="search-btn" type="submit">Pesquisar</button>
        </form>
        <div class="notice"><span class="notice-icon" aria-hidden="true">ⓘ</span><div>Os resultados são <strong>observações de cadastro</strong>, não uma lista de vagas ou de atendimento confirmado a TEA. Sem filtro de mês, mostramos a observação mais recente importada por CNES, modalidade e tipo de serviço. A ausência de resultado não comprova ausência de atendimento.</div></div>
        <div class="panel table-panel"><div class="table-meta"><span id="rehabilitationMeta">Aguardando consulta</span><span>Fonte: CNES – Serviços especializados</span></div><div id="rehabilitationResults" aria-live="polite"><div class="empty"><strong>Consulta ainda não realizada</strong>Use os filtros para consultar os cadastros importados.</div></div><nav class="pager" aria-label="Paginação de reabilitação"><button class="refresh" type="button" id="rehabilitationPrevious" disabled>Anterior</button><span id="rehabilitationPage" role="status" aria-live="polite">Aguardando consulta</span><button class="refresh" type="button" id="rehabilitationNext" disabled>Próxima</button></nav></div>
      </section>

      <section class="view" id="operatorsView" aria-labelledby="viewTitle">
        <p class="intro">Pesquise operadoras ativas ou com registro cancelado conforme os arquivos oficiais ANS importados. Município e UF indicam a sede, não a área de cobertura. Esta consulta não confirma rede credenciada, planos disponíveis ou qualidade de atendimento.</p>
        <p id="operatorsReference" class="panel-copy">Datas dos arquivos: consulte Fontes e transparência.</p>
        <form id="operatorsForm" class="toolbar">
          <label class="search-wrap"><span class="sr-only">Razão social da operadora</span><input type="search" id="operatorsQuery" placeholder="Razão social" autocomplete="off"></label>
          <label class="search-wrap"><span class="sr-only">Município da sede da operadora</span><input type="search" id="operatorsCity" placeholder="Município da sede" autocomplete="off"></label>
          <label class="search-wrap" style="flex:0 1 110px"><span class="sr-only">UF da sede</span><input id="operatorsState" maxlength="2" placeholder="UF da sede" autocomplete="off"></label>
          <label class="search-wrap"><span class="sr-only">Situação cadastral ANS</span><select id="operatorsStatus"><option value="">Todas as situações</option><option value="active">Ativas na fonte</option><option value="cancelled">Registro cancelado na fonte</option><option value="not_in_latest_source">Não encontradas na última fonte</option></select></label>
          <button type="submit" class="search-btn">Pesquisar</button>
        </form>
        <div class="panel table-panel"><div class="table-meta"><span id="operatorsMeta">Aguardando consulta</span><span>Fonte: ANS — CADOP</span></div><div id="operatorsResults" aria-live="polite"></div><nav class="pager" aria-label="Paginação de operadoras"><button class="refresh" type="button" id="operatorsPrevious" disabled>Anterior</button><span id="operatorsPage" role="status" aria-live="polite">Aguardando consulta</span><button class="refresh" type="button" id="operatorsNext" disabled>Próxima</button></nav></div>
      </section>

      <section class="view" id="plansView" aria-labelledby="viewTitle">
        <p class="intro">Consulte características cadastrais nacionais de planos e a operadora vinculada pelo registro ANS. Plano ativo não garante comercialização, atendimento a TEA, vaga ou cobertura de um procedimento. Esta consulta não inclui municípios de abrangência nem rede credenciada.</p>
        <p id="plansReference" class="panel-copy">Data do conjunto: consulte Fontes e transparência.</p>
        <form id="plansForm" class="toolbar">
          <label class="search-wrap"><span class="sr-only">Nome do plano</span><input type="search" id="plansQuery" placeholder="Nome do plano" autocomplete="off"></label>
          <label class="search-wrap"><span class="sr-only">Registro ANS da operadora</span><input id="plansOperator" maxlength="6" placeholder="Registro da operadora (6 dígitos)" inputmode="numeric" autocomplete="off"></label>
          <label class="search-wrap"><span class="sr-only">Código de registro do plano</span><input id="plansRegistration" maxlength="30" placeholder="Código do plano (exato)" autocomplete="off"></label>
          <label class="search-wrap"><span class="sr-only">Situação cadastral do plano</span><select id="plansStatus"><option value="">Todas as situações</option><option value="active">Ativo na fonte</option><option value="suspended">Suspenso</option><option value="cancelled">Cancelado</option><option value="transferred">Transferido</option></select></label>
          <button type="submit" class="search-btn">Pesquisar</button>
        </form>
        <div class="panel table-panel"><div class="table-meta"><span id="plansMeta">Aguardando consulta</span><span>Fonte: ANS — características dos produtos</span></div><div id="plansResults" aria-live="polite"></div><nav class="pager" aria-label="Paginação de planos"><button class="refresh" type="button" id="plansPrevious" disabled>Anterior</button><span id="plansPage" role="status" aria-live="polite">Aguardando consulta</span><button class="refresh" type="button" id="plansNext" disabled>Próxima</button></nav></div>
      </section>

      <section class="view" id="sourcesView" aria-labelledby="viewTitle">
        <p class="intro">A Rede Girassol pretende utilizar fontes oficiais e manter origem, data de referência e limites de cada conjunto de dados. A integração só será tratada como concluída depois de implementada e validada.</p>
        <div class="source-grid" id="allSources"><div class="panel"><p class="panel-copy">Consultando as fontes documentadas…</p></div></div>
        <div class="section-head"><div><h2>Critérios de transparência</h2><p>Regras que orientam a apresentação das informações.</p></div></div>
        <div class="about-grid">
          <article class="panel about-card"><h3>Origem e atualização</h3><p>Exibir a fonte e a data de referência quando estiverem disponíveis. Não presumir que um registro está atualizado quando a data não foi fornecida.</p></article>
          <article class="panel about-card"><h3>Vínculo com rede credenciada</h3><p>Não inferir que um estabelecimento atende determinado plano apenas por constar no CNES ou por existir um produto associado a uma operadora.</p></article>
          <article class="panel about-card"><h3>Ausência de registros</h3><p>Uma consulta vazia deve continuar vazia. Não inserir exemplos ou dados demonstrativos em resultados apresentados como se fossem oficiais.</p></article>
          <article class="panel about-card"><h3>Limites desta versão</h3><p>A carga do CNES é manual e limitada aos municípios e páginas importados. Atualização automática, cobertura nacional e integração ANS continuam pendentes.</p></article>
        </div>
      </section>

      <footer class="footer">Rede Girassol API · Interface V0.1 · Rafael Ricardo Mayer<br>Ambiente de desenvolvimento. Esta interface não confirma disponibilidade, cobertura ou credenciamento de serviços de saúde.</footer>
    </main>
  </div>
  <script>
    "use strict";
    const titles = {
      overview: "Visão geral",
      places: "Estabelecimentos",
      guide: "Encontre apoio · Experimental",
      autism: "Autismo e apoio",
      rehabilitation: "Serviços de reabilitação",
      operators: "Operadoras ANS",
      plans: "Planos ANS",
      sources: "Fontes e transparência"
    };
    const views = ["guide", "overview", "places", "autism", "rehabilitation", "operators", "plans", "sources"];
    const state = { sources: [], summary: {} };
    const byId = function (id) { return document.getElementById(id); };

    function setText(id, value) {
      const node = byId(id);
      if (node) node.textContent = value == null || value === "" ? "—" : String(value);
    }
    function safeValue(value) {
      return value == null || value === "" ? "—" : String(value);
    }
    function errorBox(message) {
      const box = document.createElement("div");
      box.className = "error";
      box.setAttribute("role", "alert");
      box.textContent = message;
      return box;
    }
    function emptyBox(title, message) {
      const box = document.createElement("div");
      box.className = "empty";
      const strong = document.createElement("strong");
      strong.textContent = title;
      box.appendChild(strong);
      box.appendChild(document.createTextNode(message));
      return box;
    }
    async function api(path) {
      const response = await fetch(path, { headers: { "Accept": "application/json" }, cache: "no-store" });
      if (!response.ok) {
        let detail = "";
        try { const body = await response.json(); detail = body.message || body.error || ""; } catch (_) {}
        throw new Error("A API respondeu HTTP " + response.status + (detail ? ": " + detail : "."));
      }
      return response.json();
    }
    function showApiStatus(ok, label) {
      byId("apiDot").className = "dot " + (ok ? "ok" : "fail");
      setText("apiStatus", label);
    }
    function countLabel(count) {
      return count + (count === 1 ? " registro retornado" : " registros retornados");
    }
    function updateMetric(kind, data, error) {
      if (error) {
        setText(kind + "Count", "—");
        setText(kind + "Note", "Consulta indisponível");
        return;
      }
      const count = Number(data && data.total);
      if (!Number.isFinite(count)) {
        setText(kind + "Count", "—");
        setText(kind + "Note", "A API não informou a quantidade");
        return;
      }
      setText(kind + "Count", String(count));
      setText(kind + "Note", "Registros importados na base atual");
    }
    function sourceLabel(status) {
      if (status === "partial") return "Integração parcial";
      if (status === "mapping_pending") return "Integração pendente";
      if (status === "implemented") return "Integração implementada";
      if (status === "validated") return "Integração validada";
      return "Estado informado pela API: " + safeValue(status);
    }
    function renderSources(targetId) {
      const target = byId(targetId);
      target.replaceChildren();
      if (!state.sources.length) {
        target.appendChild(emptyBox("Fontes indisponíveis", "A API não retornou a lista de fontes nesta consulta."));
        return;
      }
      state.sources.forEach(function (source) {
        const card = document.createElement("article");
        card.className = "source-card";
        const top = document.createElement("div");
        top.className = "source-top";
        const name = document.createElement("h3");
        name.className = "source-name";
        name.textContent = safeValue(source.name);
        const tag = document.createElement("span");
        tag.className = "status-tag";
        tag.textContent = sourceLabel(source.integration_status);
        top.append(name, tag);
        const id = document.createElement("p");
        id.className = "panel-copy";
        id.textContent = "Identificador: " + safeValue(source.id);
        card.append(top, id);
        if (source.scope) {
          const scope = document.createElement("p");
          scope.className = "panel-copy";
          scope.textContent = source.scope;
          card.appendChild(scope);
        }
        if (source.url) {
          const link = document.createElement("a");
          link.className = "source-link";
          link.href = source.url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = "Consultar fonte oficial ↗";
          card.appendChild(link);
        }
        target.appendChild(card);
      });
    }
    function makeCell(value, primary) {
      const cell = document.createElement("td");
      if (primary) cell.className = "primary";
      cell.textContent = safeValue(value);
      return cell;
    }
    function renderContact(contact) {
      const box = document.createElement("div");
      if (!contact || contact.status !== "published") {box.textContent="Contato não confirmado";return box;}
      let destination = box;
      function line(text, href) {
        const paragraph = document.createElement("p");
        const node = document.createElement(href ? "a" : "span");node.textContent=text;
        if (href) {node.href=href;if (href.startsWith("https:")) {node.target="_blank";node.rel="noopener noreferrer";}}
        paragraph.append(node);destination.append(paragraph);
      }
      (contact.phones || []).forEach(function (phone) {
        if (/^\+55[0-9]{10,11}$/.test(phone.number)) line("Ligar: " + phone.number + " · " + phone.label, "tel:"+phone.number);
      });
      if (contact.email && /^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(contact.email)) line(contact.email,"mailto:"+contact.email);
      const details = document.createElement("details");
      const summary = document.createElement("summary");summary.textContent="Fonte e conferência do contato";details.append(summary);box.append(details);destination=details;
      [ ["Página institucional",contact.website], ["Fonte do contato",contact.source_url] ].forEach(function (item) {
        try {const url=new URL(item[1]);if(url.protocol==="https:") line(item[0],url.href);} catch (_) {}
      });
      line(contact.source_kind === "cnes" ? "Telefone do cadastro CNES — confirme" : "Contato publicado em página institucional");
      if (contact.source_updated_on) line("Atualização na fonte: " + contact.source_updated_on);
      line("Página conferida: " + contact.reviewed_on);
      line(contact.note);
      return box;
    }
    function renderTable(targetId, rows, columns, emptyTitle, emptyMessage) {
      const target = byId(targetId);
      target.replaceChildren();
      if (!rows.length) {
        target.appendChild(emptyBox(emptyTitle, emptyMessage));
        return;
      }
      const scroll = document.createElement("div");
      scroll.className = "table-scroll";
      scroll.tabIndex = 0;
      scroll.setAttribute("role", "region");
      scroll.setAttribute("aria-label", "Tabela de resultados");
      const table = document.createElement("table");
      const thead = document.createElement("thead");
      const headRow = document.createElement("tr");
      columns.forEach(function (column) {
        const th = document.createElement("th");
        th.scope = "col";
        th.textContent = column.label;
        headRow.appendChild(th);
      });
      thead.appendChild(headRow);
      const tbody = document.createElement("tbody");
      rows.forEach(function (row) {
        const tr = document.createElement("tr");
        columns.forEach(function (column) {
          const value = typeof column.value === "function" ? column.value(row) : row[column.value];
          const cell = makeCell(value, Boolean(column.primary));
          if (column.contact) {
            cell.replaceChildren(renderContact(row.contact));
          }
          if (column.link) {
            try {
              const url = new URL(column.link(row));
              if (url.protocol === "https:") {
                const link = document.createElement("a");
                link.href = url.href; link.target = "_blank"; link.rel = "noopener noreferrer";
                link.textContent = safeValue(value); link.className = "source-link";
                cell.replaceChildren(link);
              }
            } catch (_) {}
          }
          tr.appendChild(cell);
        });
        tbody.appendChild(tr);
      });
      table.append(thead, tbody);
      scroll.appendChild(table);
      target.appendChild(scroll);
    }
    function showCollectionError(metaId, targetId, error) {
      setText(metaId, "Não foi possível concluir a consulta");
      const target = byId(targetId);
      target.replaceChildren(errorBox(error.message || "Falha ao consultar a API."));
    }
    const pageSize = 20;
    const collections = {
      plans: {endpoint:"/v1/plans",emptyTitle:"Nenhum plano correspondente aos filtros",columns:[
        {label:"Plano",value:"name",primary:true},{label:"Código do plano",value:"registration_code"},{label:"ID do plano na ANS",value:"plan_id"},
        {label:"Operadora",value:"operator_name"},{label:"Registro da operadora",value:"ans_code"},
        {label:"Situação na fonte",value:function(r){return {active:"Ativo",suspended:"Suspenso",cancelled:"Cancelado",transferred:"Transferido"}[r.status] || r.status;}},
        {label:"Contratação",value:"contracting_type"},{label:"Segmentação",value:"segmentation"},{label:"Abrangência (categoria)",value:"coverage_scope"},
        {label:"Acomodação",value:"accommodation"},{label:"Fator moderador",value:"cost_sharing"},{label:"Situação desde",value:"status_changed_on"},
        {label:"Data do conjunto",value:"source_updated_at"},{label:"Fonte",value:function(){return "Arquivo oficial ↗";},link:function(r){return r.source_url;}}
      ]},
      operators: {endpoint:"/v1/operators",emptyTitle:"Nenhuma operadora correspondente aos filtros",columns:[
        {label:"Razão social",value:"name",primary:true},{label:"Registro ANS",value:"ans_code"},{label:"Nome fantasia",value:"trade_name"},
        {label:"Modalidade",value:"modality"},{label:"Sede",value:function(r){return [r.city,r.state].filter(Boolean).join(" / ");}},
        {label:"Situação na fonte",value:function(r){return {active:"Ativa",cancelled:"Registro cancelado",not_in_latest_source:"Não encontrada na última fonte",unconfirmed:"Não verificada"}[r.status] || r.status;}},
        {label:"Registro na ANS",value:"registered_on"},{label:"Cancelamento",value:"cancelled_on"},{label:"Motivo informado",value:"cancellation_reason"},
        {label:"Data do arquivo ANS",value:"source_updated_at"},{label:"Fonte",value:function(){return "Arquivo oficial ↗";},link:function(r){return r.source_url;}}
      ]},
      places: { endpoint: "/v1/places", emptyTitle: "Nenhum registro disponível", columns: [
        { label: "Estabelecimento", value: "name", primary: true },
        { label: "CNES", value: "cnes_code" },
        { label: "Contato institucional", value: function () {return "";}, contact: true },
        { label: "Cidade / UF", value: function (r) { return [r.city, r.state].filter(Boolean).join(" / "); } },
        { label: "Endereço", value: "address" }, { label: "Fonte", value: "source" },
        { label: "Atualização da fonte", value: "source_updated_at" }
      ] },
      autism: { endpoint: "/v1/autism-support", emptyTitle: "Nenhum atendimento documentado disponível com esses filtros", columns: [
        { label: "Estabelecimento", value: "name", primary: true }, { label: "CNES", value: "cnes_code" },
        { label: "Contato institucional", value: function () {return "";}, contact: true },
        { label: "Cidade / UF", value: function (r) { return [r.city,r.state].filter(Boolean).join(" / "); } },
        { label: "Público e acesso informado", value: function (r) { return r.autism_evidence.scope + " " + r.autism_evidence.access_note; } },
        { label: "Fonte do atendimento", value: function () { return "Consultar publicação oficial ↗"; }, link: function (r) { return r.autism_evidence.url; } },
        { label: "Publicação da fonte", value: function (r) { return r.autism_evidence.published_on; } },
        { label: "Revisão da fonte", value: function (r) { return r.autism_evidence.reviewed_on; } }
      ] },
      rehabilitation: { endpoint: "/v1/rehabilitation", emptyTitle: "Nenhum cadastro de reabilitação disponível", columns: [
        { label: "Estabelecimento na referência", value: "name", primary: true }, { label: "CNES", value: "cnes_code" },
        { label: "Contato institucional", value: function () {return "";}, contact: true },
        { label: "Cidade / UF", value: function (r) { return [r.city, r.state].filter(Boolean).join(" / "); } },
        { label: "Modalidade cadastrada", value: "classification_name" },
        { label: "Referência CNES", value: function (r) { return r.reference_month ? r.reference_month.slice(4) + "/" + r.reference_month.slice(0,4) : "—"; } },
        { label: "Tipo de registro", value: "service_type" },
        { label: "Atendimento específico a TEA", value: function (r) { return r.autism_care_verification === "documented" ? "Documentado em fonte oficial" : "Não verificado — confirme com o serviço"; } }
      ] }
    };
    const pages = {};
    Object.keys(collections).forEach(function (kind) {
      pages[kind] = { offset: 0, nextOffset: null, filters: {}, version: 0, valid: false, loading: false };
      byId(kind + "Previous").addEventListener("click", function () {
        const page = pages[kind];
        loadCollection(kind, page.filters, Math.max(0, page.offset - pageSize));
      });
      byId(kind + "Next").addEventListener("click", function () {
        const page = pages[kind];
        if (page.nextOffset !== null) loadCollection(kind, page.filters, page.nextOffset);
      });
    });
    function updatePager(kind) {
      const page = pages[kind];
      byId(kind + "Previous").disabled = page.loading || !page.valid || page.offset === 0;
      byId(kind + "Next").disabled = page.loading || !page.valid || page.nextOffset === null;
    }
    async function loadCollection(kind, filters, offset) {
      const page = pages[kind];
      const version = ++page.version;
      page.loading = true;
      updatePager(kind);
      setText(kind + "Meta", "Consultando…");
      const params = new URLSearchParams({ limit: String(pageSize), offset: String(offset) });
      Object.keys(filters).forEach(function (key) { if (filters[key]) params.set(key, filters[key]); });
      try {
        const data = await api(collections[kind].endpoint + "?" + params.toString());
        if (version !== page.version) return;
        const rows = Array.isArray(data.results) ? data.results : [];
        if (!data.pagination || !Number.isSafeInteger(data.total)) throw new Error("A API não informou a paginação.");
        if (kind === "rehabilitation" && Array.isArray(data.classifications)) {
          const select = byId("rehabilitationClassification");
          const selected = select.value;
          select.replaceChildren(new Option("Todas as modalidades", ""));
          data.classifications.forEach(function (item) { select.appendChild(new Option(item.name, item.code)); });
          select.value = selected;
        }
        page.offset = offset;
        page.filters = filters;
        page.nextOffset = data.pagination.next_offset;
        page.valid = true;
        setText(kind + "Meta", countLabel(rows.length) + " nesta página · " + data.total + " na consulta");
        setText(kind + "Page", rows.length ? (offset + 1) + "–" + (offset + rows.length) + " de " + data.total : "0 registros nesta página · " + data.total + " na consulta");
        renderTable(kind + "Results", rows, collections[kind].columns, collections[kind].emptyTitle,
          "A consulta foi concluída, mas a base não retornou registros para esta página e filtros.");
      } catch (error) {
        if (version !== page.version) return;
        page.valid = false;
        setText(kind + "Page", "Consulta indisponível");
        showCollectionError(kind + "Meta", kind + "Results", error);
      } finally {
        if (version === page.version) { page.loading = false; updatePager(kind); }
      }
    }
    function loadPlaces(query) { return loadCollection("places", query || {}, 0); }
    function loadAutism() {
      return loadCollection("autism", {q: byId("autismQuery").value.trim(), city: byId("autismCity").value.trim(), state: byId("autismState").value.trim()}, 0);
    }
    function rehabilitationFilters() {
      return {q: byId("rehabilitationQuery").value.trim(), city: byId("rehabilitationCity").value.trim(),
        state: byId("rehabilitationState").value.trim(), classification_code: byId("rehabilitationClassification").value,
        reference_month: byId("rehabilitationMonth").value.replace("-", "")};
    }
    function loadRehabilitation() { return loadCollection("rehabilitation", rehabilitationFilters(), 0); }
    function updateAnsAvailability() {
      const ans=state.sources.find(function(source){return source.id === "ans";});
      byId("operatorsNav").hidden=!(ans && ans.operators_ready);
      byId("plansNav").hidden=!(ans && ans.plans_ready);
      if(ans && ans.plans_ready) setText("plansReference","Conjunto atualizado pela ANS em " + ans.plans_source_date + ". Catálogo nacional; os dados não confirmam rede credenciada ou oferta atual.");
      if(ans && ans.operators_ready) setText("operatorsReference","Arquivos consultados: ativas " + ans.active_source_date + "; canceladas " + ans.cancelled_source_date + ". Datas dos arquivos, não atualização individual de cada operadora.");
    }
    function loadPlans() {return loadCollection("plans",{q:byId("plansQuery").value.trim(),ans_code:byId("plansOperator").value.trim(),registration_code:byId("plansRegistration").value.trim(),status:byId("plansStatus").value},0);}
    function loadOperators() {return loadCollection("operators",{q:byId("operatorsQuery").value.trim(),city:byId("operatorsCity").value.trim(),state:byId("operatorsState").value.trim(),status:byId("operatorsStatus").value},0);}
    async function refreshOverview() {
      showApiStatus(false, "Consultando API…");
      const healthPromise = api("/health");
      const placesPromise = api("/v1/places?limit=1");
      const autismPromise = api("/v1/autism-support?limit=1");
      const rehabilitationPromise = api("/v1/rehabilitation?limit=1");
      const sourcesPromise = api("/sources");
      const results = await Promise.allSettled([healthPromise, placesPromise, autismPromise, rehabilitationPromise, sourcesPromise]);
      const health = results[0];
      if (health.status === "fulfilled" && health.value.status === "ok") {
        showApiStatus(true, "API respondendo · v" + safeValue(health.value.version));
      } else {
        showApiStatus(false, "API indisponível");
      }
      updateMetric("places", results[1].status === "fulfilled" ? results[1].value : null, results[1].status === "rejected");
      updateMetric("autism", results[2].status === "fulfilled" ? results[2].value : null, results[2].status === "rejected");
      updateMetric("rehabilitation", results[3].status === "fulfilled" ? results[3].value : null, results[3].status === "rejected");
      if (results[4].status === "fulfilled" && Array.isArray(results[4].value.sources)) {
        state.sources = results[4].value.sources;
      } else {
        state.sources = [];
      }
      updateAnsAvailability();
      renderSources("overviewSources");
      renderSources("allSources");
    }
    let guideData = null;
    let guideVersion = 0;
    function guideText(tag, text) {const node = document.createElement(tag); node.textContent = text; return node;}
    function normalizedGuide(text) {return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();}
    async function findGuide(topic) {
      const version = ++guideVersion;
      const target = byId("guideResults");
      target.setAttribute("aria-busy", "true");
      target.replaceChildren(guideText("p", "Consultando orientações revisadas…"));
      try {
        if (!guideData) guideData = await api("/v1/support-guide");
        if (version !== guideVersion) return;
        const today = new Date().toISOString().slice(0,10);
        const documents = guideData.documents.filter(function (doc) {return doc.reviewed_on <= today && doc.review_due_on >= today;});
        const words = normalizedGuide(byId("guideQuery").value).match(/[a-z0-9]+/g) || [];
        const adultTerms = documents.find(function (doc) {return doc.id === "adults";});
        const adultQuery = adultTerms && words.some(function (word) {return adultTerms.keywords.map(normalizedGuide).includes(word);});
        const searchable = adultQuery ? documents.filter(function (doc) {return doc.id === "adults" || doc.id === "access";}) : documents;
        const results = topic ? documents.filter(function (doc) {return doc.id === topic;}) : searchable.map(function (doc) {
          const terms = doc.keywords.map(normalizedGuide);
          return {doc: doc, score: new Set(words.filter(function (word) {return terms.includes(word);})).size};
        }).filter(function (item) {return item.score > 0;}).sort(function (a,b) {return b.score-a.score;}).slice(0,3).map(function (item) {return item.doc;});
        target.replaceChildren();
        if (!results.length) target.append(guideText("p", "Não encontrei orientação revisada para essa busca. Tente uma pergunta pronta. A falta de resultado não significa ausência de atendimento."));
        results.forEach(function (doc) {
          const card = document.createElement("article"); card.className = "panel"; card.style.padding = "20px"; card.style.marginBottom = "16px";
          card.append(guideText("h2",doc.title),guideText("p",doc.summary));
          const details = document.createElement("details"); details.append(guideText("summary","Ver os passos e o alcance da orientação"));
          details.append(guideText("p",doc.scope));
          const list = document.createElement("ol"); doc.steps.forEach(function (step) {list.append(guideText("li",step));}); details.append(list); card.append(details);
          const link = guideText("a",doc.source_title + " ↗");
          const source = new URL(doc.source_url);
          if (source.protocol === "https:" && source.hostname.endsWith(".gov.br")) {link.href=source.href; link.target="_blank"; link.rel="noopener noreferrer";card.append(link);}
          card.append(guideText("p", "Publicação: " + (doc.source_published_on || "data não registrada") + " · Revisão: " + doc.reviewed_on + " · Rever até: " + doc.review_due_on));
          target.append(card);
        });
      } catch (_) {
        if (version === guideVersion) target.replaceChildren(errorBox("Não foi possível carregar as orientações. Tente novamente."));
      } finally {if (version === guideVersion) target.setAttribute("aria-busy", "false");}
    }
    document.querySelectorAll("[data-guide-topic]").forEach(function (button) {button.addEventListener("click",function () {byId("guideQuery").value="";findGuide(button.getAttribute("data-guide-topic"));});});
    byId("guideForm").addEventListener("submit",function (event) {event.preventDefault();findGuide(null);});
    byId("guideClear").addEventListener("click",function () {guideVersion++;byId("guideQuery").value="";byId("guideResults").setAttribute("aria-busy","false");byId("guideResults").replaceChildren(guideText("p","Escolha uma pergunta para começar."));byId("guideQuery").focus();});
    byId("guideServices").addEventListener("click",function () {navigate("autism");});
    function navigate(view) {
      if (!views.includes(view)) return;
      views.forEach(function (name) {
        const section = byId(name + "View");
        section.classList.toggle("active", name === view);
      });
      document.querySelectorAll("[data-view]").forEach(function (button) {
        if (button.getAttribute("data-view") === view) button.setAttribute("aria-current", "page");
        else button.removeAttribute("aria-current");
      });
      setText("viewTitle", titles[view]);
      if (view === "places") loadPlaces({ q: byId("placesQuery").value.trim(), city: byId("placesCity").value.trim(), state: byId("placesState").value.trim() });
      if (view === "autism") loadAutism();
      if (view === "rehabilitation") loadRehabilitation();
      if (view === "operators") loadOperators();
      if (view === "plans") loadPlans();
      if (view === "sources") api("/sources").then(function (data) {
        state.sources = Array.isArray(data.sources) ? data.sources : [];
        updateAnsAvailability();
        renderSources("allSources");
      }).catch(function () {
        byId("allSources").replaceChildren(errorBox("Não foi possível consultar as fontes documentadas na API."));
      });
    }
    document.querySelectorAll("[data-view]").forEach(function (button) {
      button.addEventListener("click", function () { navigate(button.getAttribute("data-view")); });
    });
    byId("placesForm").addEventListener("submit", function (event) {
      event.preventDefault();
      loadPlaces({ q: byId("placesQuery").value.trim(), city: byId("placesCity").value.trim(), state: byId("placesState").value.trim() });
    });
    byId("autismForm").addEventListener("submit", function (event) {event.preventDefault(); loadAutism();});
    byId("plansForm").addEventListener("submit",function(event){event.preventDefault();loadPlans();});
    byId("operatorsForm").addEventListener("submit",function(event){event.preventDefault();loadOperators();});
    byId("rehabilitationForm").addEventListener("submit", function (event) { event.preventDefault(); loadRehabilitation(); });
    byId("refreshAll").addEventListener("click", async function () {
      await refreshOverview();
      const active = document.querySelector(".view.active");
      if (active && active.id === "placesView") loadPlaces({ q: byId("placesQuery").value.trim(), city: byId("placesCity").value.trim(), state: byId("placesState").value.trim() });
      if (active && active.id === "autismView") loadAutism();
      if (active && active.id === "rehabilitationView") loadRehabilitation();
      if (active && active.id === "operatorsView") loadOperators();
      if (active && active.id === "plansView") loadPlans();
    });
    refreshOverview();
  </script>
</body>
</html>`;