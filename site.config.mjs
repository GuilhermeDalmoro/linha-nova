// ─────────────────────────────────────────────────────────────────────────────
// PAINEL DE PERSONALIZAÇÃO DA LINHA NOVA
// Quase tudo que você vê no site é controlado por este arquivo.
// Não coloque senhas, tokens ou chaves privadas aqui: ele é público.
// Textos aceitam estes atalhos: {author} {bio} {brand} {feed} {links} {textos} {sobre}
// ─────────────────────────────────────────────────────────────────────────────
export default {
  // ── 1. IDENTIDADE ──────────────────────────────────────────────────────────
  title: 'Linha Nova',
  description: 'Ideias, opinião e reflexão independente.',
  author: 'Guilherme',
  bio: 'Um leitor curioso, um caderno aberto e a vontade de entender o mundo. Escrevo sobre história, cultura, filosofia e o que mais pedir uma nova linha.',
  language: 'pt-BR',   // idioma do site (atributo lang)
  locale: 'pt_BR',     // usado nas prévias de redes sociais
  repository: 'GuilhermeDalmoro/linha-nova', // formato usuario/repositorio
  branch: 'main',
  url: '',             // opcional: domínio próprio, ex.: 'https://linhanova.com.br'

  brand: {
    name: 'Linha Nova',
    caption: 'PUBLICAÇÃO INDEPENDENTE', // linha pequena abaixo do nome
    showCaption: true,
    logo: '',                           // ex.: '/images/logo.svg' (vazio = monograma padrão)
    monogram: ['blue', 'red', 'yellow'], // cores (nomes de theme.accents) das 3 linhas do monograma
  },

  // ── 2. VISUAL (cores, fontes, bordas) ──────────────────────────────────────
  theme: {
    light: {
      background: '#f5f5f3', surface: '#ffffff', text: '#1d1f21',
      muted: '#6b6f73', line: '#dcdddf', feature: '#e9edf2',
      hover: '#e7e8ea', softAccent: '#eceff3',
    },
    dark: {
      background: '#17181a', surface: '#1f2123', text: '#ececea',
      muted: '#a3a7ab', line: '#34373a', feature: '#222a33', softAccent: '#25282c',
    },
    // Visual sóbrio: UM único destaque (blue) + dois tons de cinza (red e yellow).
    // Para mudar a cor de destaque do site inteiro, troque só os valores de "blue".
    accents: {
      blue:   { color: '#3d6a9e', ink: '#2a4f7a', inkDark: '#9dbfe3' },
      red:    { color: '#8a8f94', ink: '#4a4e52', inkDark: '#c4c7ca' },
      yellow: { color: '#c9cacc', ink: '#5a5d60', inkDark: '#d9dbdd' },
    },
    // Para trocar fontes: instale (npm i @fontsource-variable/<fonte>), importe em
    // src/layouts/BaseLayout.astro e coloque o nome aqui. Fontes do sistema funcionam direto.
    fonts: {
      serif: "'Newsreader Variable', Georgia, serif",
      sans: "'Inter Variable', Arial, sans-serif",
    },
    radius: { small: '8px', medium: '14px', large: '20px' },
    // Tamanho do texto dos artigos (null = padrão do site). Vale para todas as telas.
    prose: { size: null, lineHeight: null }, // ex.: { size: '1.15rem', lineHeight: '1.75' }
  },

  // ── 3. MENU ────────────────────────────────────────────────────────────────
  // path relativo ('textos/') ou endereço completo ('https://...'). hidden: true esconde.
  // where: 'header' | 'footer' | 'both' (padrão). feature: some se o recurso estiver desligado em "features".
  nav: [
    { label: 'Início', path: '' },
    { label: 'Textos', path: 'textos/' },
    { label: 'Dossiês', path: 'dossies/', feature: 'dossies' },
    { label: 'Atlas', path: 'atlas/', feature: 'atlas' },
    { label: 'Categorias', path: 'categorias/', where: 'footer' },
    { label: 'Sobre', path: 'sobre/' },
    { label: 'Links', path: 'links/', where: 'footer' },
  ],

  // ── 4. CATEGORIAS (fonte única: o site, o editor e a validação usam esta lista) ──
  defaultCategory: 'Cultura',
  categories: [
    { name: 'Política', slug: 'politica', color: 'blue', description: 'O espaço público, suas escolhas e seus caminhos.' },
    { name: 'História', slug: 'historia', color: 'blue', description: 'O passado ainda tem muito a nos dizer.' },
    { name: 'Religião', slug: 'religiao', color: 'blue', description: 'Fé, tradição e as perguntas que permanecem.' },
    { name: 'Filosofia', slug: 'filosofia', color: 'blue', description: 'Demorar um pouco mais nas boas perguntas.' },
    { name: 'Cultura', slug: 'cultura', color: 'blue', description: 'Livros, arte e modos de enxergar o cotidiano.' },
    { name: 'Tecnologia', slug: 'tecnologia', color: 'blue', description: 'Ferramentas, código e uma internet mais nossa.' },
  ],

  // ── 4b. DOSSIÊS (séries de textos para ler em ordem) ───────────────────────
  // Para colocar um texto num dossiê, no topo dele: dossie: "slug"  e  dossieOrder: 1
  dossies: [
    { slug: 'sentimentos', title: 'Sentir e pensar', description: 'Amor, melancolia e impotência: o que sentimos e como a filosofia e a literatura tentam nomear isso.' },
  ],

  // ── 5. PÁGINA INICIAL ──────────────────────────────────────────────────────
  home: {
    showHero: true,
    eyebrow: 'UM CADERNO ABERTO',
    titleLine1: 'Ideias que merecem',
    titleEmphasis: 'mais de uma linha.',   // vazio = sem a segunda linha em destaque
    intro: 'Textos, ensaios e reflexões independentes de Guilherme Dalmoro.',
    featuredMode: 'featured',              // 'featured' (marcados), 'latest' (mais recente) ou 'none'
    featuredLabel: 'PARA COMEÇAR',
    readLabel: 'Ler texto',
    recentTitle: 'Textos recentes',
    recentLimit: 0,                        // 0 = mostra todos
    allPostsLabel: 'Todos os textos ↗',
    emptyText: 'Os próximos textos começam aqui.',
    showTopics: true,
    topicsLabel: 'Assuntos',
    showAbout: true,
    aboutLabel: 'LINHA NOVA',
    aboutText: 'Um espaço próprio para pensar, escrever e conversar sem pressa.',
    aboutLinkLabel: 'Sobre o projeto ↗',
  },

  // ── 6. PÁGINAS ─────────────────────────────────────────────────────────────
  pages: {
    textos: {
      description: 'Todos os artigos, ensaios e notas da Linha Nova, do mais recente ao mais antigo.',
      eyebrow: 'PALAVRA POR PALAVRA',
      title: 'Todos os textos.',
      intro: 'Artigos, ensaios e pequenas notas. Cada um, um convite para continuar pensando.',
    },
    categorias: {
      description: 'Encontre textos sobre política, história, religião, filosofia, cultura e tecnologia.',
      eyebrow: 'ALGUNS DOS TEXTOS QUE EU ESCREVO',
      title: 'Por onde começar?',
      intro: 'Escolha um assunto. Siga a linha que despertar sua curiosidade.',
      tagsTitle: 'Outras linhas de leitura',
    },
    dossies: {
      description: 'Conjuntos de textos para ler em ordem, como capítulos de uma conversa mais longa.',
      eyebrow: 'LEITURA EM SÉRIE',
      title: 'Dossiês.',
      intro: 'Conjuntos de textos que se leem em ordem, como capítulos de uma conversa mais longa.',
      emptyText: 'Os primeiros dossiês estão sendo montados.',
    },
    atlas: {
      description: 'Um mapa interativo de como os textos, assuntos e dossiês da Linha Nova se conectam.',
      eyebrow: 'MAPA DAS IDEIAS',
      title: 'Atlas de ideias.',
      intro: 'Como os textos, os assuntos e os dossiês se ligam entre si. Toque em uma ideia para ver seus vizinhos.',
    },
    favoritos: {
      description: 'Sua biblioteca pessoal: textos salvos, leituras em andamento e textos disponíveis sem internet.',
      eyebrow: 'SÓ NESTE DISPOSITIVO',
      title: 'Minha biblioteca.',
      intro: 'Textos salvos, leituras em andamento e o que já está disponível sem internet. Tudo fica guardado apenas neste navegador.',
    },
    links: {
      description: 'Os caminhos para acompanhar a Linha Nova e encontrar seu autor.',
      eyebrow: 'A CONVERSA TAMBÉM PASSA POR AQUI',
      title: 'Outros caminhos.',
      intro: 'Para acompanhar as próximas linhas e encontrar o autor.',
      emptyText: 'As redes e o contato do autor serão adicionados em breve.',
    },
  },

  about: {
    pageTitle: 'Sobre',
    description: 'Conheça a Linha Nova, um espaço autoral independente para textos e ideias.',
    eyebrow: '',
    title: ['Uma página própria minha', 'na internet.'],  // cada item é uma linha
    statement: 'Textos completamente parciais',
    // Cada bloco: { heading?, text? }. O texto aceita HTML simples (<strong>, <a>, <em>).
    body: [
      { text: ':D' },
      { text: 'Aqui cabem artigos, ensaios, notas e perguntas em aberto. História, política, religião, filosofia, cultura e tecnologia são alguns dos pontos de partida.' },
      { heading: 'Quem escreve', text: 'Meu nome é <strong>{author}</strong>. {bio}' },
      { text: 'Você pode ler sem criar conta, compartilhar um texto ou acompanhar as novas publicações pelo <a href="{feed}">feed RSS</a>. Quando os comentários estiverem abertos, também pode deixar sua leitura, pergunta ou discordância.' },
      { text: 'Para me encontrar em outros lugares, passe pela <a href="{links}">página de links</a>.' },
    ],
    panel: { eyebrow: 'LINHA NOVA', lines: ['Independente na internet.', 'Aberta a boas perguntas.'] },
  },

  footer: {
    tagline: 'Independente na internet desde 2026.',
    copyright: '',               // vazio = nome da marca
    socialLimit: 2,              // quantas redes (de "links") aparecem no rodapé
    showAuthorLink: true,
    authorLinkLabel: 'Editor',
  },

  // ── 7. RECURSOS (liga/desliga) ─────────────────────────────────────────────
  features: {
    readingTime: true, wordsPerMinute: 200,
    share: true, comments: true, pagination: true,
    tags: true, breadcrumbs: true,
    search: true, themeToggle: true, rss: true,
    // recursos de leitura
    dossies: true,     // páginas /dossies/ e caixa "Parte X de Y" nos textos
    atlas: true,       // mapa interativo das ideias
    favorites: true,   // salvar textos, progresso de leitura e "Continuar lendo"
    offline: true,     // app instalável (PWA) e leitura sem internet
    references: true,  // notas e referências com pop-up
  },

  // ── 7b. APP (PWA) ─────────────────────────────────────────────────────────
  // Nome, cores e ícones do app instalado. Vazio = usa título e cores do site.
  pwa: { name: '', shortName: '', description: '', themeColor: '', backgroundColor: '', display: 'standalone' },

  share: {
    title: 'Uma boa conversa começa com um texto.',
    // opções: whatsapp, x, telegram, facebook, linkedin, email
    networks: ['whatsapp', 'x', 'telegram', 'facebook', 'email'],
  },

  comments: {
    title: 'A conversa continua.',
    intro: 'O que este texto te fez pensar? Discordar também faz parte — com respeito.',
    // Copie os quatro valores públicos gerados por https://giscus.app/pt.
    //repo: '', repoId: '', category: '', categoryId: '',
    data-repo="GuilhermeDalmoro/linha-nova",
        data-repo-id="R_kgDOUV81Cg",
        data-category="Announcements",
        data-category-id="DIC_kwDOUV81Cs4DNfTP",

    termPrefix: 'linha-nova',
    
  },

  // ── 8. LINKS E REDES (só aparecem quando você preenche o endereço) ─────────
  links: [
    { name: 'Instagram', description: 'Entre um texto e outro.', url: '' },
    { name: 'X / Twitter', description: 'Anotações em poucas linhas.', url: '' },
    { name: 'YouTube', description: 'Conversas que vão além da página.', url: '' },
    { name: 'GitHub', description: 'Código, projetos e ideias abertas.', url: '' },
    { name: 'E-mail', description: 'Para uma conversa direta.', url: '' },
  ],

  // ── 9. PRÉVIAS EM REDES SOCIAIS ────────────────────────────────────────────
  seo: {
    defaultImage: '',      // ex.: '/images/capa-padrao.jpg' (1200×630). Usada quando o texto não tem capa.
    defaultImageAlt: '',
    twitterSite: '',       // ex.: '@seuusuario'
    themeColor: '',        // vazio = cor de fundo do tema claro
  },

  // ── 10. CSS LIVRE ──────────────────────────────────────────────────────────
  // Qualquer CSS colado aqui vale para o site todo, sem mexer nos arquivos de estilo.
  customCss: `
    :root .desktop-nav a[aria-current=page]:after{background:var(--blue)}
    :root .prose blockquote{border-left-color:var(--blue)}
    :root .rss-note>svg{color:var(--blue-ink)}
    :root ::selection{background:var(--feature);color:var(--text)}
  `,
};
