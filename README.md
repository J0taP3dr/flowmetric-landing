# FlowMetric | Landing page SaaS B2B de alta conversão

Landing page fictícia para uma plataforma de automação operacional e dashboards em tempo real. Construída com **HTML5, CSS3 e JavaScript puro**, sem frameworks, bundlers ou dependências de runtime. Projeto de portfólio com foco em Core Web Vitals e conversão em tráfego pago.

## Destaques

- **Calculadora de ROI interativa**: sliders de colaboradores, horas manuais e custo/hora; calcula horas economizadas/mês, economia anual líquida e payback em tempo real.
- **Preços com toggle** Mensal/Anual (20% OFF), atualizados dinamicamente.
- **Formulário de lead** com máscara de WhatsApp `(XX) XXXXX-XXXX`, validação em tempo real, bloqueio de e-mails pessoais e simulação de envio de payload JSON (inclui UTMs e dados da calculadora) para webhook.
- **Mockup do dashboard** feito só com HTML/CSS e indicadores "ao vivo".

## Performance

- Apenas 3 arquivos estáticos e uma fonte (Plus Jakarta Sans, `display=swap`, com `preconnect`). Nenhuma biblioteca JS.
- `script.js` com `defer`: não bloqueia renderização, o que favorece **FCP/LCP** e mantém o **TTI** muito próximo do carregamento do HTML.
- Sem imagens raster: logo, ícones (sprite `<symbol>` inline), favicon e mockup são SVG/CSS, o que elimina requisições e mantém **CLS ≈ 0**.
- Animações apenas em `transform` e `opacity` (GPU) e respeito a `prefers-reduced-motion`.
- Listeners de scroll `passive` e revelação de seções com `IntersectionObserver`.

## Acessibilidade

- Link "Ir para o conteúdo", landmarks (`header`, `nav`, `main`, `footer`) e hierarquia de títulos correta.
- Foco visível, alvos de toque de 48px, `aria-live` nos resultados da calculadora, `aria-invalid` e `role="alert"` nos erros do formulário.
- FAQ com `<details>/<summary>` nativo e modal com `<dialog>` (foco e ESC tratados pelo navegador).
- Contraste alto entre texto e fundo.

## SEO

- `title`, `meta description`, `canonical`, Open Graph e dados estruturados JSON-LD (`SoftwareApplication`).
- HTML semântico e links âncora indexáveis.

## Mobile-first

CSS escrito da menor tela para a maior, com Grid/Flexbox, `clamp()` na tipografia e breakpoints apenas onde o layout muda (760px).

## Como rodar

```bash
# qualquer servidor estático
npx serve .
# ou
python -m http.server 8000
```

## Deploy na Vercel

1. Suba a pasta para um repositório no GitHub.
2. Na Vercel, **Add New > Project** e importe o repositório.
3. Framework Preset: **Other**. Sem build command. Publique.

## Webhook real

Em `script.js`, no envio do formulário, troque o `setTimeout` pelo `fetch` comentado apontando para o seu endpoint (n8n, Make, Zapier ou API própria).

## Licença

MIT. Projeto fictício para fins de demonstração.
