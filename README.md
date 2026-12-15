# Linha Nova

**Ideias, opinião e reflexão independente.**

Linha Nova é uma publicação pessoal de Guilherme Dalmoro dedicada a artigos, ensaios e reflexões sobre política, história, religião, filosofia, cultura e tecnologia.

Um espaço próprio na internet para desenvolver ideias com calma, compartilhar leituras e abrir conversas que precisam de mais espaço do que uma legenda.

## O projeto

A proposta é simples: escrever, publicar e manter os textos acessíveis, organizados e fáceis de compartilhar.

O site prioriza leitura confortável, navegação direta e uma identidade visual própria. O conteúdo é armazenado em arquivos Markdown, permitindo manter cópias, acompanhar revisões e migrar de hospedagem quando necessário.

## Recursos

- Artigos organizados por categorias e tags.
- Busca por título, conteúdo, categoria e tags.
- Destaque editorial na página inicial.
- Estimativa automática de tempo de leitura.
- Imagens de capa e imagens no corpo dos textos.
- Compartilhamento e cópia de links.
- Feed RSS.
- Temas claro e escuro.
- Layout adaptado para computadores e celulares.
- Integração com Giscus para comentários, mediante configuração.
- Sitemap e metadados para mecanismos de busca e redes sociais.

A leitura é aberta e não exige cadastro.

## Tecnologia

O site utiliza **Astro**, com geração de páginas estáticas e conteúdo em **Markdown**. A publicação é automatizada pelo **GitHub Actions**, com hospedagem no **GitHub Pages**.

A arquitetura dispensa banco de dados e servidor próprio. Quando configurados, os comentários são armazenados no GitHub Discussions por meio do Giscus.

## Organização

| Caminho | Conteúdo |
| --- | --- |
| `content/posts/` | Artigos em Markdown. |
| `public/images/` | Imagens utilizadas nos textos. |
| `src/pages/` | Páginas do site. |
| `src/components/` | Componentes reutilizáveis da interface. |
| `src/layouts/` | Estrutura compartilhada das páginas. |
| `src/styles/global.css` | Estilos e identidade visual. |
| `site.config.mjs` | Configurações do autor, links e comentários. |
| `templates/novo-texto.md` | Modelo para novos artigos. |

## Desenvolvimento local

Com o Node.js 24 instalado, execute na pasta do projeto:

```bash
npm ci
npm run dev
```

Abra o endereço indicado no terminal.

Para gerar e verificar a versão de publicação:

```bash
npm run build
npm run verificar
```

## Publicação de textos

Os artigos ficam em `content/posts/`, em arquivos `.md`. Cada arquivo reúne título, data, categoria, resumo e conteúdo.

O modelo disponível em `templates/novo-texto.md` pode ser usado como ponto de partida. O campo `draft: true` mantém o artigo fora do site; `draft: false` permite sua publicação.

Com o GitHub Pages configurado, alterações enviadas à branch `main` iniciam automaticamente a geração e a publicação do site.

## Personalizar o site

Quase tudo é controlado por **`site.config.mjs`**, com comentários em cada bloco:

| Quero mudar… | Onde |
| --- | --- |
| Nome, slogan, autor, bio, idioma, domínio | `title`, `description`, `author`, `bio`, `language`, `url` |
| Logo e monograma | `brand` |
| Cores (claro e escuro), fontes, bordas, tamanho do texto | `theme` |
| Criar novas cores de categoria | `theme.accents` e `categories[].color` |
| Menu | `nav` |
| Categorias (nome, descrição, cor) | `categories` — vale para o site, o editor e a validação dos textos |
| Texto e seções da página inicial | `home` |
| Páginas Textos, Categorias, Links, Sobre | `pages` e `about` |
| Rodapé | `footer` |
| Ligar/desligar busca, tema escuro, compartilhar, comentários, tags, RSS, paginação, tempo de leitura | `features` |
| Redes de compartilhamento | `share.networks` |
| Imagem padrão nas prévias do WhatsApp/X | `seo.defaultImage` |
| Qualquer ajuste visual extra | `customCss` |
| Dossiês (séries de textos) | `dossies` e, em cada texto, `dossie` e `dossieOrder` |
| Ligar/desligar dossiês, atlas, favoritos, app offline e referências | `features` |
| Nome e cores do app instalado | `pwa` |

Em cada texto (`content/posts/*.md`) também é possível usar `coverPosition: "center top"` para escolher o recorte da capa.

Depois de editar, rode `npm run build` e `npm run verificar` (o GitHub faz isso sozinho ao publicar).

## Recursos de leitura

**Dossiês.** Defina o dossiê em `dossies` no `site.config.mjs` e, no topo de cada texto, escreva `dossie: sentimentos` e `dossieOrder: 1` (2, 3…). O texto ganha a caixa "Parte X de Y" e o dossiê ganha sua página em `/dossies/`.

**Minha biblioteca.** Cada texto tem os botões *Salvar* e *Ler offline*, uma barra de progresso e a volta ao ponto em que a pessoa parou. Tudo fica no navegador do leitor (`localStorage`), sem servidor; a página `/favoritos/` permite exportar e importar os dados.

**App e leitura offline (PWA).** O site pode ser instalado no celular e abre sem internet os textos que a pessoa já leu ou salvou. O service worker é gerado a cada build, então cada publicação atualiza os leitores sozinha. O nome e as cores do app vêm de `pwa` e do tema; os ícones ficam em `public/icons/`.

**Atlas de ideias.** O mapa em `/atlas/` é montado sozinho a partir de categorias, tags e dossiês. Quanto mais tags nos textos, mais conexões aparecem.

**Referências interativas.** Duas formas, que podem ser misturadas:
1. Notas de rodapé do Markdown: no texto `...frase.[^1]` e, no fim do arquivo, `[^1]: Texto da nota.` Elas viram cartões ao passar o mouse, focar ou tocar.
2. Lista de referências no topo do texto:

```yaml
references:
  - id: platao            # só letras minúsculas, números e hífen
    author: Platão
    title: O Banquete
    year: 1999            # opcional
    url: https://...      # opcional
    note: Comentário curto. # opcional
```

No texto, cite com um link para `#ref-` + o id: `[Platão](#ref-platao)`. A lista aparece no fim do texto com *Abrir fonte* e *Copiar citação*.

**Comentários (Giscus).** O componente já está pronto; só faltam quatro códigos públicos:
1. No repositório, vá em *Settings → General → Features* e ligue **Discussions**.
2. Em *Discussions*, crie uma categoria chamada "Comentários" (tipo **Announcements**).
3. Instale o app do Giscus no repositório: https://github.com/apps/giscus
4. Em https://giscus.app/pt, informe `usuario/repositorio`, escolha a categoria e copie `repoId` e `categoryId`.
5. Cole os quatro valores em `comments` no `site.config.mjs` (`repo`, `repoId`, `category`, `categoryId`).

## Licença

Consulte o arquivo [LICENSE](./LICENSE) para os termos de uso do código.

---

**Linha Nova — Independente na internet desde 2026.**
