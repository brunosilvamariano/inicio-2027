# Feliz 2027 · 1 de 365 dias

Animação original feita com **JavaScript e Canvas**: caracteres se juntam para formar “Feliz 2027”, enquanto um terminal exibe código animado. O primeiro dos 365 dias fica destacado no calendário.

Os dois formatos estão neste repositório, com **composições próprias**, sem esticar a imagem e sem faixas laterais. Ambos têm **16 segundos, 30 fps e nenhum áudio**.

| Uso | Proporção | Resolução | Vídeo |
| --- | --- | --- | --- |
| Feed | 4:5 | 1080 × 1350 | [Baixar MP4](videos/feed-4x5.mp4) |
| Stories / Reels | 9:16 | 1080 × 1920 | [Baixar MP4](videos/stories-reels-9x16.mp4) |

## Prévia

![Composição para o feed](previews/feed-4x5.png)

## Visualizar

Abra **index.html** no Chrome, Edge ou Firefox. Não precisa instalar dependências para visualizar. A página permite alternar entre os formatos, pausar, recomeçar e baixar os vídeos.

O site é estático e também pode ser servido por um servidor local ou pelo GitHub Pages.

## Editar

- **src/feed.js**: composição 4:5.
- **src/stories.js**: composição 9:16.
- **index.html**: página de apresentação e seleção de formato.
- **scripts/render.cjs**: renderização dos MP4 e das prévias.

Nos arquivos de animação, altere os textos, as cores, os pontos de amostragem e os tempos dentro de `create()` e `frame()`. `W` e `H` definem as dimensões de composição; o renderizador usa escala 1,5 para exportar em 1080 px de largura.

A janela de terminal é uma representação visual ilustrativa. O código que realmente produz a animação está nos arquivos de **src/**.

## Gerar os vídeos novamente

Requer **Node.js 20 ou superior**.

```sh
npm ci
npm run render
```

Para renderizar apenas uma versão:

```sh
npm run render:feed
npm run render:stories
```

Os vídeos são salvos em **videos/** e as imagens em **previews/**. A renderização substitui os arquivos correspondentes. O FFmpeg é instalado pela dependência `ffmpeg-static`; a instalação precisa de acesso à internet.

As fontes instaladas podem causar pequenas diferenças visuais entre sistemas. No Windows, o renderizador registra Consolas e Arial Bold quando disponíveis. Para registrar outra fonte local, defina `ANIMATION_FONT` com o caminho do arquivo antes de executar o renderizador.

## Estrutura

```text
inicio-2027/
├── index.html
├── src/
│   ├── feed.js
│   └── stories.js
├── scripts/render.cjs
├── previews/
├── videos/
├── package.json
└── package-lock.json
```
