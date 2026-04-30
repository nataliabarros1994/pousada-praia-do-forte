# Pousada Maré Serena

Site institucional completo para a **Pousada Maré Serena**, localizada em Cabo Frio - RJ.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-Mobile%20First-22d3ee)

---

## Sobre o Projeto

Este projeto é um site institucional moderno e elegante para uma pousada na Região dos Lagos. Desenvolvido com foco em:

- **Design clean** com vibe praia elegante
- **Mobile First** - totalmente responsivo
- **Performance** - código otimizado e leve
- **Acessibilidade** - navegação por teclado e suporte a leitores de tela
- **SEO** - estrutura semântica e meta tags

---

## Estrutura de Arquivos

```
pousada-mare-serena/
├── index.html          # Página inicial
├── sobre.html          # Página Sobre Nós
├── quartos.html        # Página de Quartos
├── contato.html        # Página de Contato
├── assets/
│   ├── css/
│   │   └── style.css   # Estilos completos
│   ├── js/
│   │   └── script.js   # Interações e funcionalidades
│   └── images/         # Pasta para imagens (adicionar)
└── README.md           # Este arquivo
```

---

## Paleta de Cores

| Cor | Hex | Uso |
|-----|-----|-----|
| Azul Marinho | `#0f172a` | Cor principal, textos |
| Areia Clara | `#f1f5f9` | Fundos alternativos |
| Turquesa | `#22d3ee` | Destaques, CTAs |
| Branco | `#ffffff` | Fundos, textos claros |
| Verde WhatsApp | `#25D366` | Botões WhatsApp |

---

## Funcionalidades

### Navegação
- Menu fixo no topo com efeito de scroll
- Menu mobile responsivo (hamburger)
- Links com smooth scroll

### Páginas
- **Home**: Hero impactante, destaques, preview de quartos, depoimentos, CTA
- **Sobre**: História, missão/visão/valores, estatísticas animadas, equipe
- **Quartos**: Detalhes completos de cada acomodação com preços
- **Contato**: Formulário completo, informações de contato, FAQ, mapa

### Interações
- Animações suaves no scroll (AOS)
- Contadores animados
- FAQ com accordion
- Formulário com validação e redirecionamento para WhatsApp
- Máscara de telefone
- Botão flutuante do WhatsApp

---

## Como Usar

### 1. Download/Clone
```bash
git clone <url-do-repositorio>
cd pousada-mare-serena
```

### 2. Abrir no Navegador
Basta abrir o arquivo `index.html` no navegador ou usar um servidor local:

```bash
# Com Python 3
python -m http.server 8000

# Com Node.js (npx)
npx serve

# Com PHP
php -S localhost:8000
```

### 3. Personalização

#### Imagens
Adicione suas imagens na pasta `assets/images/` e atualize os placeholders nos arquivos HTML.

#### WhatsApp
Substitua o número `5522999999999` pelo número real da pousada em todos os arquivos.

#### Informações
Atualize endereço, e-mail, telefone e outras informações nos arquivos HTML.

#### Google Maps
Substitua o placeholder do mapa em `contato.html` por um iframe real do Google Maps.

---

## Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilos modernos (Flexbox, Grid, Custom Properties)
- **JavaScript Vanilla** - Sem dependências externas
- **Google Fonts** - Playfair Display + Inter
- **SVG Icons** - Ícones embutidos no código

---

## Características Técnicas

### CSS
- Variáveis CSS (Custom Properties)
- Mobile First
- Flexbox e CSS Grid
- Animações e transições suaves
- Media queries para todos os breakpoints
- Suporte a `prefers-reduced-motion` e `prefers-contrast`

### JavaScript
- Vanilla JS (sem dependências)
- IIFE para evitar poluição do escopo global
- Intersection Observer para animações
- Debounce e Throttle para performance
- Acessibilidade (navegação por teclado)

### SEO
- Meta tags otimizadas
- Open Graph tags
- Estrutura semântica (header, nav, main, section, article, footer)
- Imagens com alt text

---

## Breakpoints

| Dispositivo | Largura |
|-------------|---------|
| Mobile | < 576px |
| Tablet | 576px - 767px |
| Tablet Landscape | 768px - 991px |
| Desktop | 992px - 1199px |
| Desktop Large | >= 1200px |

---

## Browser Support

- Chrome (últimas 2 versões)
- Firefox (últimas 2 versões)
- Safari (últimas 2 versões)
- Edge (últimas 2 versões)
- iOS Safari
- Android Chrome

---

## Performance

O site foi desenvolvido com foco em performance:

- Zero dependências JavaScript externas
- CSS otimizado e minificável
- Lazy loading de imagens
- Fontes com `font-display: swap`
- SVG inline para ícones

---

## Licença

Este projeto está sob a licença MIT. Sinta-se livre para usar e modificar.

---

## Contato

Desenvolvido para fins de portfólio.

Para a **Pousada Maré Serena**:
- WhatsApp: (22) 99999-9999
- E-mail: contato@mareserena.com.br
- Endereço: Rua das Palmeiras, 123 - Cabo Frio, RJ

---

Feito com empenho e carinho.
