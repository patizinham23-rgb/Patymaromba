# Mansão Maromba — Landing Page

Landing page premium para o energético fictício **Mansão Maromba**, voltado para o público fitness e de alta performance.

## 🚀 Demo

Abra o arquivo `index.html` diretamente no navegador.

## 📁 Estrutura do Projeto

```
maromba/
├── index.html              # Página principal
├── css/
│   ├── main.css            # Entry point (importa todos os componentes)
│   └── components/
│       ├── variables.css   # Design tokens (cores, tipografia, espaçamento)
│       ├── base.css        # Reset, layout utilities
│       ├── navbar.css      # Navbar com scroll-aware background
│       ├── button.css      # Botões com shimmer, ripple e pulse
│       ├── card.css        # Cards de benefícios, produtos e depoimentos
│       ├── hero.css        # Seção hero com animações
│       ├── carousel.css    # Carrossel infinito de latas
│       └── sections.css    # Todas as demais seções
├── js/
│   └── main.js             # Interações e microanimações
├── can-orange.png          # Lata Black Citrus (gerada com IA)
├── can-red.png             # Lata Red Berry (gerada com IA)
└── can-green.png           # Lata Green Punch (gerada com IA)
```

## 🎨 Metodologia CSS — BEM

Todos os componentes seguem a metodologia BEM:
- **Block**: `.hero`, `.btn`, `.card`, `.navbar`
- **Element**: `.hero__title`, `.btn__icon`, `.card__text`
- **Modifier**: `.btn--primary`, `.card--product`, `.navbar--scrolled`

## ✨ Features

- **Banner de destaque** com raio laranja e nome da marca
- **Hero** com lata flutuante e efeito de tilt 3D no mouse
- **Carrossel infinito** de latas com hover lift
- **Seção de benefícios** com cards animados
- **Seção sobre o produto** com lata em destaque
- **Seção de sabores** (3 latas com imagens geradas por IA)
- **Depoimentos** de atletas
- **CTA forte** com botão pulsante
- **Formulário de assinatura** com validação
- **Navbar** responsiva com fundo glassmorphism no scroll
- **Count-up** animado nos números
- **Microinterações** em todos os botões (ripple, shimmer, hover)
- **Reveal animations** nas seções ao rolar
- **Design responsivo** para mobile

## 🎯 Público-alvo

Pessoas fitness e de alta performance: atletas, crossfitters, fisiculturistas e praticantes de academia.

## 🛠️ Tecnologias

- HTML5 semântico
- CSS3 vanilla (BEM, Custom Properties, Animations)
- JavaScript vanilla (ES2020+, Intersection Observer)
- Google Fonts: Barlow Condensed + Inter

---

> Produto **fictício** criado para fins de demonstração de design e desenvolvimento web.
