# Ebook Studio

Uma skill para Claude criar e-books completos com conteúdo e direção visual integrados:

**ideia → conceito → estrutura → pesquisa → redação → revisão → design → produção**

O diferencial é o design responsivo ao tema. A skill interpreta o assunto, o público, o tom e a transformação prometida no prompt para criar uma identidade visual própria — capa, paleta, tipografia, componentes, diagramas e ritmo de página — em vez de aplicar um modelo visual genérico.

## O que ela entrega

- definição de público, promessa e escopo;
- arquitetura de capítulos e planejamento de pesquisa;
- controle de fontes, afirmações e citações;
- redação e revisão em passes separados;
- direção de arte e capa alinhadas ao tema do prompt;
- layout HTML/CSS responsivo e preparado para impressão;
- orientação para PDF e EPUB;
- validação estrutural e checklist de inspeção visual.

## Instalação no Claude Code

Clone o repositório para a pasta de skills pessoais:

```bash
git clone https://github.com/AripMiranda/ebook-studio.git ~/.claude/skills/ebook-studio
```

Ou copie a pasta `ebook-studio` para `.claude/skills/ebook-studio` dentro de um projeto específico.

## Exemplos de uso

```text
Use $ebook-studio para criar um e-book de 12 mil palavras sobre organização financeira para freelancers. O visual deve transmitir clareza, autonomia e confiança, com uma estética editorial contemporânea. Entregue o manuscrito, a direção visual e uma versão HTML pronta para imprimir.
```

```text
Use $ebook-studio para transformar estes artigos em um e-book. Preserve minha voz, verifique todas as estatísticas e crie uma capa ousada inspirada no tema “crescimento sem caos”.
```

```text
Use $ebook-studio para revisar e redesenhar meu e-book existente. Quero menos aparência de template, melhor hierarquia e um sistema visual coerente com o público de profissionais de saúde.
```

## Estrutura da skill

```text
ebook-studio/
├── SKILL.md
├── agents/openai.yaml
├── references/
├── assets/templates/
├── assets/web/
└── scripts/validate-ebook.mjs
```

O layout incluído é um ponto de partida. A skill instrui o Claude a substituir os tokens visuais pelo sistema derivado de cada prompt.

## Validação de um projeto

Com Node.js instalado:

```bash
node scripts/validate-ebook.mjs /caminho/para/o-projeto-do-ebook
```

O validador verifica a estrutura mínima, arquivos ausentes, marcadores não resolvidos e problemas básicos de acessibilidade. Ele não substitui revisão editorial nem inspeção visual do PDF/EPUB renderizado.

## Publicação

Antes de tornar o repositório público, escolha uma licença compatível com a forma como você deseja permitir reutilização e contribuições. Nenhuma licença foi imposta automaticamente neste pacote.

