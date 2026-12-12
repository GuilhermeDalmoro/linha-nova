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
      background: '#f6f2e9', surface: '#fcfaf5', text: '#202020',
      muted: '#69665f', line: '#dedad1', feature: '#e5ebed',
      hover: '#e8e4dc', softAccent: '#f0e9d4',
    },
    dark: {
      background: '#1c1e20', surface: '#242729', text: '#efebe2',
      muted: '#b3afa6', line: '#3c3e3e', feature: '#27333b', softAccent: '#342f24',
    },
    // Cada acento vira uma cor que você pode usar em categorias.
    // Crie quantos quiser: { color, ink (texto no claro), inkDark (texto no escuro) }.
    accents: {
      blue:   { color: '#587da0', ink: '#345a7b', inkDark: '#a9c7e1' },
      red:    { color: '#c66c5d', ink: '#94493e', inkDark: '#e9a497' },
      yellow: { color: '#d4ad42', ink: '#796014', inkDark: '#e2c674' },
      // verde: { color: '#5b8f6e', ink: '#2f6244', inkDark: '#a6d3b5' },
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
  nav: [
    { label: 'Início', path: '' },
    { label: 'Textos', path: 'textos/' },
    { label: 'Categorias', path: 'categorias/' },
    { label: 'Sobre', path: 'sobre/' },
    { label: 'Links', path: 'links/' },
  ],

  // ── 4. CATEGORIAS (fonte única: o site, o editor e a validação usam esta lista) ──
  defaultCategory: 'Cultura',
  categories: [
    { name: 'Política', slug: 'politica', color: 'blue', description: 'O espaço público, suas escolhas e seus caminhos.' },
    { name: 'História', slug: 'historia', color: 'red', description: 'O passado ainda tem muito a nos dizer.' },
    { name: 'Religião', slug: 'religiao', color: 'yellow', description: 'Fé, tradição e as perguntas que permanecem.' },
    { name: 'Filosofia', slug: 'filosofia', color: 'blue', description: 'Demorar um pouco mais nas boas perguntas.' },
    { name: 'Cultura', slug: 'cultura', color: 'red', description: 'Livros, arte e modos de enxergar o cotidiano.' },
    { name: 'Tecnologia', slug: 'tecnologia', color: 'yellow', description: 'Ferramentas, código e uma internet mais nossa.' },
  ],

  // ── 5. PÁGINA INICIAL ──────────────────────────────────────────────────────
  home: {
    showHero: true,
    eyebrow: 'TESTE DE PERSONALIZAÇÃO',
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
    authorLinkLabel: 'Acesso do autor', // sugestão: 'Escrever' (é um editor, não um login)
  },

  // ── 7. RECURSOS (liga/desliga) ─────────────────────────────────────────────
  features: {
    readingTime: true, wordsPerMinute: 200,
    share: true, comments: true, pagination: true,
    tags: true, breadcrumbs: true,
    search: true, themeToggle: true, rss: true,
  },

  share: {
    title: 'Uma boa conversa começa com um texto.',
    // opções: whatsapp, x, telegram, facebook, linkedin, email
    networks: ['whatsapp', 'x'],
  },

  comments: {
    title: 'A conversa continua.',
    intro: 'O que este texto te fez pensar? Discordar também faz parte — com respeito.',
    // Copie os quatro valores públicos gerados por https://giscus.app/pt.
    repo: '', repoId: '', category: '', categoryId: '',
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
  customCss: '',
};
