# SitePreview (web)

Criador de prévias de sites para comércios locais. Roda 100% no navegador, sem instalação, sem login e sem internet.

## Como usar
Dê duplo clique em `index.html` (Chrome, Edge ou Firefox).
Opcional no VS Code: extensão **Live Server** > "Open with Live Server".

## Desenvolvimento com recarga automática
Com Node.js e Make instalados, rode `make dev` e abra o endereço exibido (padrão `http://localhost:5173`; outra porta: `make dev PORT=3000`). A página recarrega quando um arquivo é salvo. `make test` roda os testes.
Sem Make: `node tools/dev-server.js`. No Windows, o Make pode ser instalado com `winget install ezwinports.make`.
Os projetos abertos por esse endereço ficam separados dos abertos pelo duplo clique.

## Estrutura
```
index.html            estrutura (HTML) da interface
css/app.css           estilo (CSS) da interface
js/icons.js           ícones SVG (Lucide, licença em licenses/)
js/font-data.js       fontes embutidas em base64 (licenças em licenses/)
js/fonts.js           pares de fontes e tamanhos de texto
js/utils.js           utilidades, ícones, avisos, janelas, gerador de ZIP
js/site-runtime.js    JavaScript que roda dentro do site gerado
js/templates.js       segmentos e modelos (adicione novos aqui)
js/sanitize.js        validação de projetos carregados/importados e de links
js/site.js            gerador do site (HTML + CSS dos sites criados)
js/state.js           projetos, desfazer/refazer, salvamento automático
js/ui.js              painel, galeria de modelos e editor
js/export.js          apresentar ao cliente, exportar, importar, atalhos
js/main.js            inicialização
```
A ordem dos `<script>` no `index.html` importa: não troque.

## Onde ficam os projetos
No armazenamento local do navegador. Use Exportar > Backup (.json) para guardar ou levar para outro computador, e Importar para restaurar.

## Testes
Com Node.js 18 ou superior: `node --test "tests/*.test.js"`. Não há dependências para instalar.

## Atalhos
Ctrl/Cmd + Z desfazer, + Y refazer, + S salvar, + Enter apresentar, Esc voltar.
