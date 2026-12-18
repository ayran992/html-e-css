    // ==========================================
    // CONFIGURAÇÃO GERAL E EXEMPLOS PADRÃO
    // ==========================================
    const LEVEL_INFO = {
      1: { name: 'Nível 1 • Iniciante', cls: 'l1' },
      2: { name: 'Nível 2 • Intermediário', cls: 'l2' },
      3: { name: 'Nível 3 • Avançado', cls: 'l3' }
    };

    const FREE_HTML_DEFAULT = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Laboratório HTML5</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 20px; color: #0f172a; }
    h1 { color: #e34f26; }
  </style>
</head>
<body>
  <h1>Olá, HTML5!</h1>
  <p>Teste tags livremente aqui.</p>
</body>
</html>`;

    const FREE_JS_DEFAULT = `// Teste JavaScript livremente
const nome = "Dev";
console.log("Bem-vindo ao laboratório,", nome);
[1, 2, 3].map(n => n * 2);`;

    // ==========================================
    // TRILHA HTML5 (35 TAGS POR NÍVEL)
    // ==========================================
    const HTML_ITEMS = [
      { id: 'h1-tag', level: 1, name: '<h1>', desc: 'Define o título principal mais importante da página.', task: 'Escreva um título <h1> com o texto "Meu Site".', hint: 'Use <h1>Meu Site</h1>.', solution: '<h1>Meu Site</h1>', validate: c => /<h1\b[^>]*>[\s\S]*<\/h1>/i.test(c) },
      { id: 'p-tag', level: 1, name: '<p>', desc: 'Cria um parágrafo de texto corrido.', task: 'Escreva um parágrafo <p> com qualquer frase.', hint: 'Use <p>Olá mundo</p>.', solution: '<p>Olá mundo</p>', validate: c => /<p\b[^>]*>[\s\S]*\S+[\s\S]*<\/p>/i.test(c) },
      { id: 'h2-h6-tag', level: 1, name: '<h2> a <h6>', desc: 'Define subtítulos e seções em ordem decrescente de importância.', task: 'Escreva um subtítulo <h2> com o texto "Sobre".', hint: 'Use <h2>Sobre</h2>.', solution: '<h2>Sobre</h2>', validate: c => /<h[2-6]\b[^>]*>[\s\S]*\S+[\s\S]*<\/h[2-6]>/i.test(c) },
      { id: 'br-tag', level: 1, name: '<br>', desc: 'Insere uma quebra de linha simples dentro de um texto.', task: 'Use <br> para quebrar a linha entre "Linha 1" e "Linha 2".', hint: 'Escreva Linha 1<br>Linha 2.', solution: 'Linha 1<br>Linha 2', validate: c => /<br\s*\/?>/i.test(c) },
      { id: 'hr-tag', level: 1, name: '<hr>', desc: 'Cria uma linha horizontal para separar blocos de conteúdo.', task: 'Separe dois parágrafos com uma tag <hr>.', hint: 'Use <p>A</p><hr><p>B</p>.', solution: '<p>Parte 1</p>\n<hr>\n<p>Parte 2</p>', validate: c => /<hr\s*\/?>/i.test(c) },
      { id: 'strong-tag', level: 1, name: '<strong>', desc: 'Dá importância semântica forte ao texto, geralmente em negrito.', task: 'Destaque a palavra "importante" usando <strong>.', hint: 'Use <strong>importante</strong>.', solution: '<p>Aviso <strong>importante</strong>.</p>', validate: c => /<strong\b[^>]*>[\s\S]*\S+[\s\S]*<\/strong>/i.test(c) },
      { id: 'em-tag', level: 1, name: '<em>', desc: 'Adiciona ênfase semântica ao texto, geralmente em itálico.', task: 'Enfatize a palavra "essencial" usando <em>.', hint: 'Use <em>essencial</em>.', solution: '<p>HTML é <em>essencial</em>.</p>', validate: c => /<em\b[^>]*>[\s\S]*\S+[\s\S]*<\/em>/i.test(c) },
      { id: 'span-tag', level: 1, name: '<span>', desc: 'Contêiner em linha usado para agrupar ou estilizar trechos de texto.', task: 'Envolva "destaque" em uma tag <span>.', hint: 'Use <span>destaque</span>.', solution: '<p>Texto com <span>destaque</span>.</p>', validate: c => /<span\b[^>]*>[\s\S]*\S+[\s\S]*<\/span>/i.test(c) },
      { id: 'a-tag', level: 2, name: '<a>', desc: 'Cria um link clicável para outra URL.', task: 'Crie um link <a> apontando para https://example.com.', hint: 'Inclua href="https://example.com".', solution: '<a href="https://example.com">Visitar</a>',
        steps: [
          { label: '1. Abrir link', insert: '<a ' },
          { label: '2. Destino', insert: 'href="https://example.com"' },
          { label: '3. Texto', insert: '>Visitar</a>' }
        ],
        anatomy: [
          { token: '<a ...>', role: 'Abertura', desc: 'Inicia o elemento de hiperlink.', test: c => /<a\b/i.test(c) },
          { token: 'href="..."', role: 'Destino', desc: 'Define a URL de destino do clique.', test: c => /href\s*=\s*["']https?:\/\/[^"']+["']/i.test(c) },
          { token: '</a>', role: 'Fechamento', desc: 'Encerra o link.', test: c => /<\/a>/i.test(c) }
        ],
        validate: c => /<a\b[^>]*href\s*=\s*["']https?:\/\/[^"']+["'][^>]*>[\s\S]*<\/a>/i.test(c) },
      { id: 'img-tag', level: 2, name: '<img>', desc: 'Exibe uma imagem na página com texto alternativo.', task: 'Adicione uma <img> com atributos src e alt.', hint: 'Use <img src="..." alt="Descrição">.', solution: '<img src="https://placehold.co/240x120" alt="Exemplo">',
        steps: [
          { label: '1. Tag imagem', insert: '<img ' },
          { label: '2. Origem', insert: 'src="https://placehold.co/240x120" ' },
          { label: '3. Descrição', insert: 'alt="Exemplo">' }
        ],
        anatomy: [
          { token: '<img>', role: 'Tag vazia', desc: 'Elemento sem fechamento para exibir imagens.', test: c => /<img\b/i.test(c) },
          { token: 'src="..."', role: 'Origem', desc: 'Caminho ou URL da imagem.', test: c => /src\s*=\s*["'][^"']+["']/i.test(c) },
          { token: 'alt="..."', role: 'Acessibilidade', desc: 'Texto alternativo se a imagem não carregar.', test: c => /alt\s*=\s*["'][^"']*["']/i.test(c) }
        ],
        validate: c => /<img\b[^>]*src\s*=\s*["'][^"']+["'][^>]*alt\s*=\s*["'][^"']*["'][^>]*>/i.test(c) },
      { id: 'ul-tag', level: 2, name: '<ul>', desc: 'Cria uma lista não ordenada com marcadores.', task: 'Crie uma lista <ul> com ao menos um item <li>.', hint: 'Use <ul><li>Item</li></ul>.', solution: '<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>',
        steps: [
          { label: '1. Abrir lista', insert: '<ul>\n  ' },
          { label: '2. Item', insert: '<li>HTML</li>\n' },
          { label: '3. Fechar lista', insert: '</ul>' }
        ],
        anatomy: [
          { token: '<ul>', role: 'Abertura', desc: 'Inicia a lista não ordenada.', test: c => /<ul\b/i.test(c) },
          { token: '<li>', role: 'Item', desc: 'Define cada marcador interno da lista.', test: c => /<li\b[^>]*>[\s\S]*<\/li>/i.test(c) },
          { token: '</ul>', role: 'Fechamento', desc: 'Encerra a lista.', test: c => /<\/ul>/i.test(c) }
        ],
        validate: c => /<ul\b[^>]*>[\s\S]*<li\b[^>]*>[\s\S]*<\/li>[\s\S]*<\/ul>/i.test(c) },
      { id: 'ol-tag', level: 2, name: '<ol>', desc: 'Cria uma lista ordenada numerada automaticamente.', task: 'Crie uma lista <ol> com ao menos um item <li>.', hint: 'Use <ol><li>Passo 1</li></ol>.', solution: '<ol>\n  <li>Passo 1</li>\n  <li>Passo 2</li>\n</ol>',
        steps: [
          { label: '1. Abrir lista', insert: '<ol>\n  ' },
          { label: '2. Passo', insert: '<li>Passo 1</li>\n' },
          { label: '3. Fechar lista', insert: '</ol>' }
        ],
        anatomy: [
          { token: '<ol>', role: 'Abertura', desc: 'Inicia a lista numerada.', test: c => /<ol\b/i.test(c) },
          { token: '<li>', role: 'Item', desc: 'Define cada etapa numerada.', test: c => /<li\b[^>]*>[\s\S]*<\/li>/i.test(c) },
          { token: '</ol>', role: 'Fechamento', desc: 'Encerra a lista.', test: c => /<\/ol>/i.test(c) }
        ],
        validate: c => /<ol\b[^>]*>[\s\S]*<li\b[^>]*>[\s\S]*<\/li>[\s\S]*<\/ol>/i.test(c) },
      { id: 'li-tag', level: 2, name: '<li>', desc: 'Define um item individual dentro de uma lista <ul> ou <ol>.', task: 'Escreva um item <li> com texto.', hint: 'Use <li>Estudar</li>.', solution: '<li>Estudar HTML</li>', validate: c => /<li\b[^>]*>[\s\S]*\S+[\s\S]*<\/li>/i.test(c) },
      { id: 'div-tag', level: 2, name: '<div>', desc: 'Agrupa elementos em bloco para organizar layout e estilos.', task: 'Crie um bloco <div> com algum conteúdo interno.', hint: 'Use <div>Conteúdo</div>.', solution: '<div>\n  <p>Bloco de conteúdo</p>\n</div>', validate: c => /<div\b[^>]*>[\s\S]*\S+[\s\S]*<\/div>/i.test(c) },
      { id: 'header-tag', level: 2, name: '<header>', desc: 'Define o cabeçalho introdutório de uma página ou seção.', task: 'Crie um <header> contendo um título <h1>.', hint: 'Use <header><h1>Site</h1></header>.', solution: '<header>\n  <h1>Meu Site</h1>\n</header>', validate: c => /<header\b[^>]*>[\s\S]*<\/header>/i.test(c) },
      { id: 'nav-tag', level: 2, name: '<nav>', desc: 'Agrupa os links principais de navegação.', task: 'Crie um <nav> com pelo menos um link <a>.', hint: 'Use <nav><a href="#inicio">Início</a></nav>.', solution: '<nav>\n  <a href="#inicio">Início</a>\n</nav>', validate: c => /<nav\b[^>]*>[\s\S]*<a\b[^>]*>[\s\S]*<\/a>[\s\S]*<\/nav>/i.test(c) },
      { id: 'main-tag', level: 2, name: '<main>', desc: 'Representa o conteúdo principal e único da página.', task: 'Crie um <main> com um parágrafo ou título.', hint: 'Use <main><p>Principal</p></main>.', solution: '<main>\n  <p>Conteúdo principal</p>\n</main>', validate: c => /<main\b[^>]*>[\s\S]*\S+[\s\S]*<\/main>/i.test(c) },
      { id: 'section-tag', level: 2, name: '<section>', desc: 'Agrupa conteúdos relacionados dentro de uma mesma temática.', task: 'Crie uma <section> com um título <h2>.', hint: 'Use <section><h2>Serviços</h2></section>.', solution: '<section>\n  <h2>Serviços</h2>\n</section>', validate: c => /<section\b[^>]*>[\s\S]*<\/section>/i.test(c) },
      { id: 'article-tag', level: 2, name: '<article>', desc: 'Representa um conteúdo independente, como post ou notícia.', task: 'Crie um <article> com um título e texto.', hint: 'Use <article><h3>Post</h3><p>Texto</p></article>.', solution: '<article>\n  <h3>Notícia</h3>\n  <p>Resumo</p>\n</article>', validate: c => /<article\b[^>]*>[\s\S]*<\/article>/i.test(c) },
      { id: 'footer-tag', level: 2, name: '<footer>', desc: 'Define o rodapé de uma página ou seção.', task: 'Crie um <footer> com direitos autorais.', hint: 'Use <footer><p>© 2026</p></footer>.', solution: '<footer>\n  <p>© 2026 Guia Web</p>\n</footer>', validate: c => /<footer\b[^>]*>[\s\S]*<\/footer>/i.test(c) },
      { id: 'doctype-tag', level: 3, name: '<!DOCTYPE html>', desc: 'Declara que o documento utiliza o padrão HTML5.', task: 'Escreva a declaração <!DOCTYPE html>.', hint: 'Use exatamente <!DOCTYPE html>.', solution: '<!DOCTYPE html>', validate: c => /<!DOCTYPE\s+html>/i.test(c) },
      { id: 'html-tag', level: 3, name: '<html>', desc: 'Elemento raiz que envolve todo o documento HTML.', task: 'Crie uma tag <html> com atributo lang="pt-BR".', hint: 'Use <html lang="pt-BR"></html>.', solution: '<html lang="pt-BR">\n  <body>Olá</body>\n</html>',
        steps: [
          { label: '1. Abrir raiz', insert: '<html ' },
          { label: '2. Idioma', insert: 'lang="pt-BR"' },
          { label: '3. Corpo e fim', insert: '>\n  <body>Olá</body>\n</html>' }
        ],
        anatomy: [
          { token: '<html lang="pt-BR">', role: 'Abertura', desc: 'Abre o documento e informa o idioma.', test: c => /<html\b[^>]*lang\s*=\s*["']pt-BR["']/i.test(c) },
          { token: '</html>', role: 'Fechamento', desc: 'Encerra a raiz do documento.', test: c => /<\/html>/i.test(c) }
        ],
        validate: c => /<html\b[^>]*lang\s*=\s*["']pt-BR["'][^>]*>[\s\S]*<\/html>/i.test(c) },
      { id: 'head-tag', level: 3, name: '<head>', desc: 'Armazena metadados, título e links invisíveis ao corpo.', task: 'Crie um <head> contendo um <title>.', hint: 'Use <head><title>Site</title></head>.', solution: '<head>\n  <meta charset="UTF-8">\n  <title>Site</title>\n</head>',
        steps: [
          { label: '1. Abrir head', insert: '<head>\n  ' },
          { label: '2. Título', insert: '<title>Site</title>\n' },
          { label: '3. Fechar head', insert: '</head>' }
        ],
        anatomy: [
          { token: '<head>', role: 'Abertura', desc: 'Inicia a área de metadados.', test: c => /<head\b/i.test(c) },
          { token: '<title>', role: 'Título', desc: 'Define o nome exibido na aba.', test: c => /<title\b[^>]*>[\s\S]*<\/title>/i.test(c) },
          { token: '</head>', role: 'Fechamento', desc: 'Encerra os metadados.', test: c => /<\/head>/i.test(c) }
        ],
        validate: c => /<head\b[^>]*>[\s\S]*<title\b[^>]*>[\s\S]*<\/title>[\s\S]*<\/head>/i.test(c) },
      { id: 'meta-tag', level: 3, name: '<meta>', desc: 'Fornece metadados como codificação de caracteres e viewport.', task: 'Adicione uma tag <meta charset="UTF-8">.', hint: 'Use <meta charset="UTF-8">.', solution: '<meta charset="UTF-8">',
        steps: [
          { label: '1. Tag meta', insert: '<meta ' },
          { label: '2. Codificação', insert: 'charset="UTF-8">' }
        ],
        anatomy: [
          { token: '<meta>', role: 'Tag vazia', desc: 'Declara metadados sem fechamento.', test: c => /<meta\b/i.test(c) },
          { token: 'charset="UTF-8"', role: 'Atributo', desc: 'Suporta acentos e caracteres especiais.', test: c => /charset\s*=\s*["']UTF-8["']/i.test(c) }
        ],
        validate: c => /<meta\b[^>]*charset\s*=\s*["']UTF-8["'][^>]*>/i.test(c) },
      { id: 'title-tag', level: 3, name: '<title>', desc: 'Define o título exibido na aba do navegador.', task: 'Escreva um <title> com o texto "Meu Projeto".', hint: 'Use <title>Meu Projeto</title>.', solution: '<title>Meu Projeto</title>', validate: c => /<title\b[^>]*>[\s\S]*\S+[\s\S]*<\/title>/i.test(c) },
      { id: 'body-tag', level: 3, name: '<body>', desc: 'Agrupa todo o conteúdo visível da página.', task: 'Crie um <body> com um parágrafo dentro.', hint: 'Use <body><p>Olá</p></body>.', solution: '<body>\n  <p>Conteúdo visível</p>\n</body>',
        steps: [
          { label: '1. Abrir body', insert: '<body>\n  ' },
          { label: '2. Parágrafo', insert: '<p>Conteúdo visível</p>\n' },
          { label: '3. Fechar body', insert: '</body>' }
        ],
        anatomy: [
          { token: '<body>', role: 'Abertura', desc: 'Inicia a área visível ao usuário.', test: c => /<body\b/i.test(c) },
          { token: '<p>', role: 'Conteúdo', desc: 'Elemento visível dentro do corpo.', test: c => /<p\b[^>]*>[\s\S]*<\/p>/i.test(c) },
          { token: '</body>', role: 'Fechamento', desc: 'Encerra o corpo da página.', test: c => /<\/body>/i.test(c) }
        ],
        validate: c => /<body\b[^>]*>[\s\S]*\S+[\s\S]*<\/body>/i.test(c) },
      { id: 'form-tag', level: 3, name: '<form>', desc: 'Agrupa campos de entrada para envio de dados.', task: 'Crie um <form> contendo um <input> e um <button>.', hint: 'Aninhe <input> e <button> dentro de <form>.', solution: '<form><input type="email" placeholder="Seu e-mail"><button type="submit">Enviar</button></form>',
        steps: [
          { label: '1. Abrir form', insert: '<form>\n  ' },
          { label: '2. Campo', insert: '<input type="email" placeholder="Seu e-mail">\n  ' },
          { label: '3. Botão e fim', insert: '<button type="submit">Enviar</button>\n</form>' }
        ],
        anatomy: [
          { token: '<form>...</form>', role: 'Contêiner', desc: 'Agrupa os campos enviados juntos.', test: c => /<form\b[^>]*>[\s\S]*<\/form>/i.test(c) },
          { token: '<input>', role: 'Entrada', desc: 'Campo onde o usuário digita.', test: c => /<input\b/i.test(c) },
          { token: '<button>', role: 'Ação', desc: 'Dispara o envio do formulário.', test: c => /<button\b[^>]*>[\s\S]*<\/button>/i.test(c) }
        ],
        validate: c => /<form\b[^>]*>[\s\S]*<input\b[^>]*>[\s\S]*<button\b[^>]*>[\s\S]*<\/button>[\s\S]*<\/form>/i.test(c) },
      { id: 'label-tag', level: 3, name: '<label>', desc: 'Associa um rótulo acessível a um campo de formulário.', task: 'Crie um <label for="email"> com texto.', hint: 'Use <label for="email">E-mail</label>.', solution: '<label for="email">E-mail:</label>\n<input id="email" type="email">',
        steps: [
          { label: '1. Abrir label', insert: '<label ' },
          { label: '2. Vincular id', insert: 'for="email"' },
          { label: '3. Texto e fim', insert: '>E-mail:</label>' }
        ],
        anatomy: [
          { token: '<label>', role: 'Abertura', desc: 'Inicia o rótulo acessível.', test: c => /<label\b/i.test(c) },
          { token: 'for="..."', role: 'Vínculo', desc: 'Liga o rótulo ao id do input.', test: c => /for\s*=\s*["'][^"']+["']/i.test(c) },
          { token: '</label>', role: 'Fechamento', desc: 'Encerra o rótulo.', test: c => /<\/label>/i.test(c) }
        ],
        validate: c => /<label\b[^>]*for\s*=\s*["'][^"']+["'][^>]*>[\s\S]*<\/label>/i.test(c) },
      { id: 'input-tag', level: 3, name: '<input>', desc: 'Campo interativo para entrada de texto, e-mail, senha e mais.', task: 'Crie um <input> com atributos type e placeholder.', hint: 'Use <input type="text" placeholder="Nome">.', solution: '<input type="text" placeholder="Digite seu nome">',
        steps: [
          { label: '1. Abrir input', insert: '<input ' },
          { label: '2. Tipo', insert: 'type="text" ' },
          { label: '3. Dica', insert: 'placeholder="Digite seu nome">' }
        ],
        anatomy: [
          { token: '<input>', role: 'Campo', desc: 'Elemento de entrada interativo.', test: c => /<input\b/i.test(c) },
          { token: 'type="..."', role: 'Tipo', desc: 'Define o formato esperado (text, email, etc.).', test: c => /type\s*=\s*["'][^"']+["']/i.test(c) }
        ],
        validate: c => /<input\b[^>]*type\s*=\s*["'][^"']+["'][^>]*>/i.test(c) },
      { id: 'textarea-tag', level: 3, name: '<textarea>', desc: 'Campo de texto multilinha para mensagens ou comentários.', task: 'Crie uma <textarea> com placeholder.', hint: 'Use <textarea placeholder="Mensagem"></textarea>.', solution: '<textarea rows="3" placeholder="Sua mensagem"></textarea>',
        steps: [
          { label: '1. Abrir área', insert: '<textarea ' },
          { label: '2. Dica', insert: 'placeholder="Sua mensagem">' },
          { label: '3. Fechar', insert: '</textarea>' }
        ],
        anatomy: [
          { token: '<textarea>', role: 'Abertura', desc: 'Inicia campo de múltiplas linhas.', test: c => /<textarea\b/i.test(c) },
          { token: '</textarea>', role: 'Fechamento', desc: 'Encerra a área de texto.', test: c => /<\/textarea>/i.test(c) }
        ],
        validate: c => /<textarea\b[^>]*>[\s\S]*<\/textarea>/i.test(c) },
      { id: 'button-tag', level: 3, name: '<button>', desc: 'Cria um botão clicável para ações ou envio de formulários.', task: 'Crie um <button> com o texto "Enviar".', hint: 'Use <button type="button">Enviar</button>.', solution: '<button type="button">Enviar</button>', validate: c => /<button\b[^>]*>[\s\S]*\S+[\s\S]*<\/button>/i.test(c) },
      { id: 'table-tag', level: 3, name: '<table>', desc: 'Organiza informações em linhas e colunas.', task: 'Crie uma <table> com ao menos uma linha <tr> e célula <td>.', hint: 'Use <table><tr><td>Dado</td></tr></table>.', solution: '<table><tr><th>Item</th><td>Valor</td></tr></table>',
        steps: [
          { label: '1. Abrir tabela', insert: '<table>\n  ' },
          { label: '2. Linha e dado', insert: '<tr><td>Dado</td></tr>\n' },
          { label: '3. Fechar tabela', insert: '</table>' }
        ],
        anatomy: [
          { token: '<table>...</table>', role: 'Tabela', desc: 'Contêiner principal de dados tabulares.', test: c => /<table\b[^>]*>[\s\S]*<\/table>/i.test(c) },
          { token: '<tr>', role: 'Linha', desc: 'Agrupa as células de uma linha.', test: c => /<tr\b/i.test(c) },
          { token: '<td> / <th>', role: 'Célula', desc: 'Guarda o valor ou cabeçalho da coluna.', test: c => /<(td|th)\b/i.test(c) }
        ],
        validate: c => /<table\b[^>]*>[\s\S]*<tr\b[^>]*>[\s\S]*<(th|td)\b[^>]*>[\s\S]*<\/(th|td)>[\s\S]*<\/tr>[\s\S]*<\/table>/i.test(c) },
      { id: 'tr-tag', level: 3, name: '<tr>', desc: 'Define uma linha horizontal dentro de uma tabela.', task: 'Crie uma linha <tr> contendo células <td>.', hint: 'Use <tr><td>A</td><td>B</td></tr>.', solution: '<tr><td>Linha 1</td><td>Coluna 2</td></tr>',
        steps: [
          { label: '1. Abrir linha', insert: '<tr>' },
          { label: '2. Células', insert: '<td>A</td><td>B</td>' },
          { label: '3. Fechar linha', insert: '</tr>' }
        ],
        anatomy: [
          { token: '<tr>...</tr>', role: 'Linha', desc: 'Define uma fileira horizontal.', test: c => /<tr\b[^>]*>[\s\S]*<\/tr>/i.test(c) },
          { token: '<td>', role: 'Célula', desc: 'Conteúdo de cada coluna.', test: c => /<td\b[^>]*>[\s\S]*<\/td>/i.test(c) }
        ],
        validate: c => /<tr\b[^>]*>[\s\S]*<(th|td)\b[^>]*>[\s\S]*<\/(th|td)>[\s\S]*<\/tr>/i.test(c) },
      { id: 'th-tag', level: 3, name: '<th>', desc: 'Define uma célula de cabeçalho em uma tabela.', task: 'Crie um cabeçalho <th> com o texto "Nome".', hint: 'Use <th>Nome</th>.', solution: '<table><tr><th>Nome</th></tr></table>', validate: c => /<th\b[^>]*>[\s\S]*\S+[\s\S]*<\/th>/i.test(c) },
      { id: 'td-tag', level: 3, name: '<td>', desc: 'Define uma célula de dado comum dentro de uma linha.', task: 'Crie uma célula <td> com algum valor.', hint: 'Use <td>R$ 10</td>.', solution: '<table><tr><td>R$ 10</td></tr></table>', validate: c => /<td\b[^>]*>[\s\S]*\S+[\s\S]*<\/td>/i.test(c) }
    ];

    // ==========================================
    // TRILHA JAVASCRIPT (20 FUNDAMENTOS POR NÍVEL)
    // ==========================================
    const JS_ITEMS = [
      { id: 'js-let', level: 1, name: 'let', desc: 'Declara uma variável de escopo de bloco que pode ter o valor reatribuído.', task: 'Declare uma variável pontos com let e atribua 10.', hint: 'Use let pontos = 10;', solution: 'let pontos = 10;\npontos = 25;\nconsole.log(pontos);',
        steps: [
          { label: '1. Palavra let', insert: 'let ' },
          { label: '2. Nome e valor', insert: 'pontos = 10;' },
          { label: '3. Exibir', insert: '\nconsole.log(pontos);' }
        ],
        anatomy: [
          { token: 'let', role: 'Declaração', desc: 'Cria variável mutável no bloco.', test: c => /\blet\b/.test(c) },
          { token: 'pontos = 10', role: 'Atribuição', desc: 'Associa o nome ao número 10.', test: c => /\bpontos\s*=\s*10\b/.test(c) }
        ],
        validate: c => /\blet\s+pontos\s*=\s*10\b/.test(c) },
      { id: 'js-const', level: 1, name: 'const', desc: 'Declara uma constante que não deve ser reatribuída.', task: 'Declare uma constante chamada curso com o valor "JavaScript".', hint: 'Use const curso = "JavaScript";', solution: 'const curso = "JavaScript";\nconsole.log(curso);',
        steps: [
          { label: '1. Palavra const', insert: 'const ' },
          { label: '2. Nome', insert: 'curso = ' },
          { label: '3. Texto', insert: '"JavaScript";' }
        ],
        anatomy: [
          { token: 'const', role: 'Constante', desc: 'Impede reatribuição acidental.', test: c => /\bconst\b/.test(c) },
          { token: 'curso = "..."', role: 'Valor', desc: 'Texto inicial da constante.', test: c => /\bcurso\s*=\s*["']JavaScript["']/.test(c) }
        ],
        validate: c => /\bconst\s+curso\s*=\s*["']JavaScript["']/.test(c) },
      { id: 'js-typeof', level: 1, name: 'typeof', desc: 'Retorna uma string indicando o tipo de dado de um valor ou variável.', task: 'Exiba o tipo de 42 ou "Olá" usando console.log(typeof ...).', hint: 'Use console.log(typeof 42);', solution: 'console.log(typeof "Olá");\nconsole.log(typeof 42);',
        steps: [
          { label: '1. Saída', insert: 'console.log(' },
          { label: '2. Operador', insert: 'typeof 42' },
          { label: '3. Fechar', insert: ');' }
        ],
        anatomy: [
          { token: 'typeof', role: 'Operador', desc: 'Descobre o tipo primitivo do valor.', test: c => /\btypeof\b/.test(c) },
          { token: 'console.log(...)', role: 'Exibição', desc: 'Imprime o resultado no console.', test: c => /console\.log\s*\(/.test(c) }
        ],
        validate: c => /console\.log\s*\(\s*typeof\s+[^)]+\)/.test(c) },
      { id: 'js-template', level: 1, name: 'Template Strings', desc: 'Strings com crase (`) que permitem interpolar variáveis com ${...}.', task: 'Use template string com ${...} dentro de console.log.', hint: 'Ex.: console.log(`Olá, ${nome}!`);', solution: 'const nome = "Ana";\nconsole.log(`Olá, ${nome}!`);',
        steps: [
          { label: '1. Variável', insert: 'const nome = "Ana";\n' },
          { label: '2. Crase e bloco', insert: 'console.log(`Olá, ${nome}!`);' }
        ],
        anatomy: [
          { token: '`...`', role: 'Crase', desc: 'Habilita interpolação de expressões.', test: c => /`[^`]*`/.test(c) },
          { token: '${...}', role: 'Interpolação', desc: 'Insere o valor da variável dentro do texto.', test: c => /\$\{[^}]+\}/.test(c) }
        ],
        validate: c => /`[^`]*\$\{[^}]+\}[^`]*`/.test(c) },
      { id: 'js-log', level: 1, name: 'console.log()', desc: 'Exibe mensagens no console para depuração.', task: 'Imprima "Olá JS" usando console.log.', hint: 'Use console.log("Olá JS");', solution: 'console.log("Olá JS");', validate: c => /console\.log\s*\(\s*["']Olá JS["']\s*\)/.test(c) },
      { id: 'js-if', level: 2, name: 'if / else', desc: 'Executa blocos de código conforme uma condição.', task: 'Escreva um if que verifique idade >= 18.', hint: 'Use if (idade >= 18) { ... }', solution: 'const idade = 20;\nif (idade >= 18) {\n  console.log("Maior de idade");\n} else {\n  console.log("Menor");\n}',
        steps: [
          { label: '1. Variável', insert: 'const idade = 20;\n' },
          { label: '2. Condição', insert: 'if (idade >= 18) {\n  console.log("Maior");\n}' },
          { label: '3. Alternativa', insert: ' else {\n  console.log("Menor");\n}' }
        ],
        anatomy: [
          { token: 'if (condição)', role: 'Teste', desc: 'Só entra no bloco se for verdadeiro.', test: c => /\bif\s*\([^)]*>=\s*18[^)]*\)/.test(c) },
          { token: '{ ... }', role: 'Bloco', desc: 'Agrupa as instruções executadas.', test: c => /\{[\s\S]*\}/.test(c) }
        ],
        validate: c => /\bif\s*\([^)]*>=\s*18[^)]*\)/.test(c) },
      { id: 'js-switch', level: 2, name: 'switch', desc: 'Compara uma expressão com vários casos possíveis de forma organizada.', task: 'Crie um switch com pelo menos um case e break.', hint: 'Use switch (cor) { case "verde": break; }', solution: 'const cor = "verde";\nswitch (cor) {\n  case "verde": console.log("Siga"); break;\n  default: console.log("Atenção");\n}',
        steps: [
          { label: '1. Valor base', insert: 'const cor = "verde";\n' },
          { label: '2. Estrutura', insert: 'switch (cor) {\n  case "verde":\n    console.log("Siga");\n    break;\n}' }
        ],
        anatomy: [
          { token: 'switch (expr)', role: 'Seletor', desc: 'Avalia o valor uma vez.', test: c => /\bswitch\s*\([^)]+\)/.test(c) },
          { token: 'case ...:', role: 'Caso', desc: 'Compara com um valor específico.', test: c => /\bcase\b/.test(c) },
          { token: 'break;', role: 'Parada', desc: 'Impede cair no próximo caso sem querer.', test: c => /\bbreak\b/.test(c) }
        ],
        validate: c => /\bswitch\s*\([^)]+\)\s*\{[\s\S]*\bcase\b[\s\S]*\bbreak\b/.test(c) },
      { id: 'js-for', level: 2, name: 'for', desc: 'Laço de repetição clássico com contador, condição e incremento.', task: 'Escreva um laço for que conte de 1 até 3.', hint: 'Use for (let i = 1; i <= 3; i++) { ... }', solution: 'for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}',
        steps: [
          { label: '1. Cabeçalho', insert: 'for (let i = 1; i <= 3; i++) {\n  ' },
          { label: '2. Corpo', insert: 'console.log(i);\n}' }
        ],
        anatomy: [
          { token: 'let i = 1', role: 'Início', desc: 'Define o contador inicial.', test: c => /\bfor\s*\(\s*(let|var)\s+\w+\s*=\s*\d+/.test(c) },
          { token: 'i <= 3', role: 'Limite', desc: 'Continua enquanto for verdadeiro.', test: c => /;\s*[^;]*<=?\s*3\s*;/.test(c) },
          { token: 'i++', role: 'Passo', desc: 'Incrementa o contador a cada volta.', test: c => /\+\+/.test(c) }
        ],
        validate: c => /\bfor\s*\(\s*(let|var)\s+\w+\s*=\s*\d+\s*;[^;]+;[^)]+\)/.test(c) },
      { id: 'js-ternary', level: 2, name: 'Operador Ternário', desc: 'Forma curta de escrever um if/else simples em uma linha.', task: 'Use ? : para definir status com base em saldo >= 0.', hint: 'Ex.: const status = saldo >= 0 ? "OK" : "Negativo";', solution: 'const saldo = 50;\nconst status = saldo >= 0 ? "OK" : "Negativo";\nconsole.log(status);',
        steps: [
          { label: '1. Variável', insert: 'const saldo = 50;\n' },
          { label: '2. Ternário', insert: 'const status = saldo >= 0 ? "OK" : "Negativo";' }
        ],
        anatomy: [
          { token: 'saldo >= 0', role: 'Condição', desc: 'Expressão avaliada como verdadeira ou falsa.', test: c => />=\s*0/.test(c) },
          { token: '? "OK" : "Negativo"', role: 'Branches', desc: 'Valor se verdadeiro (?) e se falso (:).', test: c => /\?\s*["'][^"']+["']\s*:\s*["'][^"']+["']/.test(c) }
        ],
        validate: c => />=\s*0\s*\?\s*["'][^"']+["']\s*:\s*["'][^"']+["']/.test(c) },
      { id: 'js-fn', level: 2, name: 'function', desc: 'Cria um bloco reutilizável de lógica.', task: 'Crie uma função soma(a, b) que retorne a + b.', hint: 'Use return a + b;', solution: 'function soma(a, b) {\n  return a + b;\n}\nconsole.log(soma(2, 3));',
        steps: [
          { label: '1. Assinatura', insert: 'function soma(a, b) {\n  ' },
          { label: '2. Retorno', insert: 'return a + b;\n}' },
          { label: '3. Chamada', insert: '\nconsole.log(soma(2, 3));' }
        ],
        anatomy: [
          { token: 'function soma(a, b)', role: 'Declaração', desc: 'Nomeia a função e seus parâmetros de entrada.', test: c => /function\s+soma\s*\(\s*a\s*,\s*b\s*\)/.test(c) },
          { token: 'return a + b', role: 'Retorno', desc: 'Devolve a soma para quem chamou.', test: c => /return\s+a\s*\+\s*b/.test(c) }
        ],
        validate: c => /function\s+soma\s*\(\s*a\s*,\s*b\s*\)[\s\S]*return\s+a\s*\+\s*b/.test(c) },
      { id: 'js-arrow', level: 2, name: 'Arrow Function (=>)', desc: 'Sintaxe curta e moderna para declarar funções.', task: 'Crie uma arrow function dobrar usando =>.', hint: 'Ex.: const dobrar = n => n * 2;', solution: 'const dobrar = n => n * 2;\nconsole.log(dobrar(5));',
        steps: [
          { label: '1. Nome', insert: 'const dobrar = ' },
          { label: '2. Parâmetro', insert: 'n => ' },
          { label: '3. Cálculo', insert: 'n * 2;' }
        ],
        anatomy: [
          { token: 'const dobrar =', role: 'Referência', desc: 'Guarda a função em uma constante.', test: c => /\bconst\s+dobrar\s*=/.test(c) },
          { token: '=>', role: 'Seta', desc: 'Define a função e retorna implicitamente se sem chaves.', test: c => /=>/.test(c) }
        ],
        validate: c => /(?:const|let)\s+\w+\s*=\s*\(?[^)=]*\)?\s*=>/.test(c) },
      { id: 'js-try-catch', level: 2, name: 'try / catch', desc: 'Captura erros em tempo de execução sem travar a aplicação.', task: 'Escreva um bloco try { ... } catch (err) { ... }.', hint: 'Use try e catch para tratar exceções.', solution: 'try {\n  console.log("Ok");\n} catch (err) {\n  console.error(err.message);\n}',
        steps: [
          { label: '1. Bloco try', insert: 'try {\n  console.log("Ok");\n}' },
          { label: '2. Bloco catch', insert: ' catch (err) {\n  console.error(err.message);\n}' }
        ],
        anatomy: [
          { token: 'try { ... }', role: 'Tentativa', desc: 'Código que pode lançar erro.', test: c => /\btry\s*\{[\s\S]*\}/.test(c) },
          { token: 'catch (err)', role: 'Tratamento', desc: 'Recebe o erro e evita travar o app.', test: c => /\bcatch\s*\([^)]*\)/.test(c) }
        ],
        validate: c => /\btry\s*\{[\s\S]*\}\s*catch\s*\([^)]*\)\s*\{/.test(c) },
      { id: 'js-push-pop', level: 3, name: '.push() / .pop()', desc: 'Adiciona itens ao final com .push() ou remove o último com .pop().', task: 'Adicione um item a um array usando .push().', hint: 'Ex.: frutas.push("Uva");', solution: 'const frutas = ["Maçã"];\nfrutas.push("Uva");\nconsole.log(frutas);',
        steps: [
          { label: '1. Array', insert: 'const frutas = ["Maçã"];\n' },
          { label: '2. Adicionar', insert: 'frutas.push("Uva");' }
        ],
        anatomy: [
          { token: 'frutas', role: 'Lista', desc: 'Array onde o item será inserido.', test: c => /\[[^\]]*\]/.test(c) },
          { token: '.push(...)', role: 'Método', desc: 'Acrescenta o elemento no final.', test: c => /\.\s*push\s*\([^)]+\)/.test(c) }
        ],
        validate: c => /\.\s*push\s*\([^)]+\)/.test(c) },
      { id: 'js-map', level: 3, name: '.map()', desc: 'Transforma cada item de um array em um novo array.', task: 'Use .map() para dobrar os números de [1, 2, 3].', hint: 'Ex.: [1, 2, 3].map(n => n * 2)', solution: 'const dobrados = [1, 2, 3].map(n => n * 2);\nconsole.log(dobrados);',
        steps: [
          { label: '1. Base', insert: '[1, 2, 3]' },
          { label: '2. Transformar', insert: '.map(n => n * 2)' }
        ],
        anatomy: [
          { token: '[1, 2, 3]', role: 'Origem', desc: 'Lista de entrada.', test: c => /\[[^\]]*\]/.test(c) },
          { token: '.map(n => ...)', role: 'Mapeamento', desc: 'Gera novo array transformado.', test: c => /\.map\s*\(/.test(c) }
        ],
        validate: c => /\[[^\]]*\]\s*\.map\s*\(/.test(c) },
      { id: 'js-filter', level: 3, name: '.filter()', desc: 'Filtra elementos de um array que atendem a uma condição.', task: 'Use .filter() para manter números >= 18.', hint: 'Ex.: [12, 18, 25].filter(i => i >= 18)', solution: 'const adultos = [12, 18, 25].filter(i => i >= 18);\nconsole.log(adultos);',
        steps: [
          { label: '1. Idades', insert: '[12, 18, 25]' },
          { label: '2. Filtro', insert: '.filter(i => i >= 18)' }
        ],
        anatomy: [
          { token: '.filter(...)', role: 'Filtro', desc: 'Mantém apenas itens que retornam true.', test: c => /\.filter\s*\(/.test(c) },
          { token: 'i >= 18', role: 'Critério', desc: 'Condição de aprovação.', test: c => />=\s*18/.test(c) }
        ],
        validate: c => /\.\s*filter\s*\(\s*\w+\s*=>[^)]+\)/.test(c) },
      { id: 'js-foreach', level: 3, name: '.forEach()', desc: 'Executa uma função para cada elemento de um array.', task: 'Percorra um array usando .forEach().', hint: 'Ex.: ["A", "B"].forEach(item => console.log(item));', solution: '["HTML", "JS"].forEach(item => console.log(item));',
        steps: [
          { label: '1. Lista', insert: '["HTML", "JS"]' },
          { label: '2. Percorrer', insert: '.forEach(item => console.log(item));' }
        ],
        anatomy: [
          { token: '.forEach(...)', role: 'Iteração', desc: 'Executa ação para cada item.', test: c => /\.forEach\s*\(/.test(c) }
        ],
        validate: c => /\.\s*forEach\s*\(/.test(c) },
      { id: 'js-query', level: 3, name: 'document.querySelector()', desc: 'Seleciona o primeiro elemento HTML que corresponde a um seletor CSS.', task: 'Use document.querySelector() para buscar um seletor.', hint: 'Ex.: document.querySelector("h1")', solution: 'const titulo = document.querySelector("h1");\nconsole.log(titulo);',
        steps: [
          { label: '1. DOM', insert: 'document.querySelector(' },
          { label: '2. Seletor', insert: '"h1")' }
        ],
        anatomy: [
          { token: 'document.querySelector', role: 'Busca DOM', desc: 'Localiza o primeiro elemento que bate com o seletor.', test: c => /document\.querySelector\s*\(/.test(c) }
        ],
        validate: c => /document\.querySelector\s*\(\s*["'][^"']+["']\s*\)/.test(c) },
      { id: 'js-textcontent', level: 3, name: 'element.textContent', desc: 'Lê ou altera o texto interno de um elemento HTML com segurança.', task: 'Acesse ou altere .textContent de um elemento.', hint: 'Ex.: el.textContent = "Novo texto";', solution: 'const el = document.querySelector("h1");\nif (el) el.textContent = "Atualizado";',
        steps: [
          { label: '1. Selecionar', insert: 'const el = document.querySelector("h1");\n' },
          { label: '2. Texto', insert: 'if (el) el.textContent = "Atualizado";' }
        ],
        anatomy: [
          { token: '.textContent', role: 'Propriedade', desc: 'Lê ou define texto puro sem interpretar HTML.', test: c => /\.textContent\b/.test(c) }
        ],
        validate: c => /\.textContent\b/.test(c) },
      { id: 'js-event', level: 3, name: 'addEventListener()', desc: 'Registra um ouvinte para eventos como click, input ou submit.', task: 'Chame addEventListener("click", ...) em um elemento.', hint: 'Ex.: btn.addEventListener("click", () => {});', solution: 'const btn = document.querySelector("button");\nif (btn) btn.addEventListener("click", () => console.log("Clicou"));',
        steps: [
          { label: '1. Elemento', insert: 'const btn = document.querySelector("button");\n' },
          { label: '2. Ouvinte', insert: 'if (btn) btn.addEventListener("click", () => console.log("Clicou"));' }
        ],
        anatomy: [
          { token: 'addEventListener', role: 'Evento', desc: 'Associa uma função a uma ação do usuário.', test: c => /\.addEventListener\s*\(/.test(c) },
          { token: '"click"', role: 'Tipo', desc: 'Nome do evento escutado.', test: c => /["']click["']/.test(c) }
        ],
        validate: c => /\.addEventListener\s*\(\s*["']click["']/.test(c) },
      { id: 'js-storage', level: 3, name: 'localStorage', desc: 'Salva dados simples no navegador entre recarregamentos.', task: 'Salve a chave "tema" com valor "dark" no localStorage.', hint: 'Use localStorage.setItem("tema", "dark").', solution: 'localStorage.setItem("tema", "dark");\nconsole.log(localStorage.getItem("tema"));',
        steps: [
          { label: '1. Salvar', insert: 'localStorage.setItem("tema", "dark");\n' },
          { label: '2. Ler', insert: 'console.log(localStorage.getItem("tema"));' }
        ],
        anatomy: [
          { token: 'localStorage.setItem', role: 'Persistência', desc: 'Grava chave e valor no navegador.', test: c => /localStorage\.setItem\s*\(/.test(c) }
        ],
        validate: c => /localStorage\.setItem\s*\(\s*["']tema["']\s*,\s*["']dark["']\s*\)/.test(c) }
    ];

    // ==========================================
    // ESTADO DA APLICAÇÃO E ELEMENTOS DO DOM
    // ==========================================
    let currentTrack = localStorage.getItem('guia_web_track') === 'js' ? 'js' : 'html';
    let filterLevel = 'all';
    let filterStatus = 'all';
    let searchQuery = '';
    let activeChallenge = null;

    const modal = document.getElementById('challenge-modal');
    const modalEditor = document.getElementById('modal-editor');
    const modalGhost = document.getElementById('modalGhost');
    const btnToggleGhost = document.getElementById('btn-toggle-ghost');
    const modalIframe = document.getElementById('modal-iframe');
    const modalConsole = document.getElementById('modal-console');
    const modalHint = document.getElementById('modal-hint-box');
    const modalFeedback = document.getElementById('modal-feedback');

    let isGhostVisible = localStorage.getItem('guia_web_ghost_visible') !== 'false';
    let currentGhostTarget = '';

    // ==========================================
    // CÓDIGO FANTASMA (GHOST TEXT)
    // ==========================================
    function applyGhostVisibility() {
      modalGhost.classList.toggle('hidden-guide', !isGhostVisible);
      btnToggleGhost.textContent = isGhostVisible ? 'Ocultar guia' : 'Mostrar guia';
      modalEditor.placeholder = isGhostVisible ? '' : 'Digite o código aqui...';
    }

    function updateGhostOverlay() {
      const typed = modalEditor.value;
      const target = currentGhostTarget || '';
      let html = '';

      for (let i = 0; i < target.length; i++) {
        const ch = escapeHtml(target[i]);
        if (i < typed.length) {
          html += `<span class="ghost-done">${ch}</span>`;
        } else {
          html += ch;
        }
      }

      modalGhost.innerHTML = html;
      modalGhost.scrollTop = modalEditor.scrollTop;
      modalGhost.scrollLeft = modalEditor.scrollLeft;
    }

    applyGhostVisibility();
    btnToggleGhost.addEventListener('click', () => {
      isGhostVisible = !isGhostVisible;
      localStorage.setItem('guia_web_ghost_visible', String(isGhostVisible));
      applyGhostVisibility();
    });

    modalEditor.addEventListener('scroll', () => {
      modalGhost.scrollTop = modalEditor.scrollTop;
      modalGhost.scrollLeft = modalEditor.scrollLeft;
    });

    // ==========================================
    // UTILITÁRIOS
    // ==========================================
    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function formatValue(val) {
      if (typeof val === 'string') return val;
      if (val === undefined) return 'undefined';
      if (val === null) return 'null';
      if (typeof val === 'object') {
        try { return JSON.stringify(val, null, 2); } catch { return String(val); }
      }
      return String(val);
    }

    function showToast(msg) {
      const toast = document.getElementById('toast');
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
    }

    function getItems() { return currentTrack === 'html' ? HTML_ITEMS : JS_ITEMS; }
    function getDoneKey() { return currentTrack === 'html' ? 'guia_web_done_html' : 'guia_web_done_js'; }

    function getDone() {
      try {
        const parsed = JSON.parse(localStorage.getItem(getDoneKey()) || '[]');
        return Array.isArray(parsed) ? parsed : [];
      } catch { return []; }
    }

    function markDone(id) {
      const done = getDone();
      if (!done.includes(id)) {
        done.push(id);
        localStorage.setItem(getDoneKey(), JSON.stringify(done));
      }
    }

    // ==========================================
    // PROGRESSO E RENDERIZAÇÃO DOS NÍVEIS
    // ==========================================
    function renderProgress() {
      const items = getItems();
      const done = getDone();
      const total = items.length;
      const doneCount = items.filter(i => done.includes(i.id)).length;
      const pct = total ? Math.round((doneCount / total) * 100) : 0;

      document.getElementById('overall-label').textContent = `Progresso Geral — ${currentTrack === 'html' ? 'HTML5' : 'JavaScript'}`;
      document.getElementById('overall-stats').textContent = `${doneCount} / ${total} (${pct}%)`;
      document.getElementById('overall-bar').style.width = `${pct}%`;

      [1, 2, 3].forEach(lvl => {
        const lvlItems = items.filter(i => i.level === lvl);
        const lvlDone = lvlItems.filter(i => done.includes(i.id)).length;
        const lvlPct = lvlItems.length ? Math.round((lvlDone / lvlItems.length) * 100) : 0;
        document.getElementById(`lvl${lvl}-stats`).textContent = `${lvlDone}/${lvlItems.length}`;
        document.getElementById(`lvl${lvl}-bar`).style.width = `${lvlPct}%`;
      });
    }

    function renderLevels() {
      const container = document.getElementById('levels-container');
      const done = getDone();
      const q = searchQuery.toLowerCase().trim();
      const levelsToRender = filterLevel === 'all' ? [1, 2, 3] : [Number(filterLevel)];

      const htmlBlocks = levelsToRender.map(lvl => {
        const meta = LEVEL_INFO[lvl];
        const items = getItems().filter(item => {
          if (item.level !== lvl) return false;
          const isDone = done.includes(item.id);
          if (filterStatus === 'pending' && isDone) return false;
          if (filterStatus === 'done' && !isDone) return false;
          if (q && !item.name.toLowerCase().includes(q) && !item.desc.toLowerCase().includes(q) && !item.task.toLowerCase().includes(q)) {
            return false;
          }
          return true;
        });

        if (!items.length) return '';

        return `
          <div class="level-block">
            <div class="level-header">
              <div class="level-title-wrap">
                <span class="level-badge ${meta.cls}">${meta.name}</span>
                <h3>${meta.name.split('•')[1].trim()}</h3>
              </div>
              <span class="level-sub">${items.length} desafio${items.length === 1 ? '' : 's'}</span>
            </div>
            <div class="cards-grid">
              ${items.map(item => {
                const isDone = done.includes(item.id);
                return `
                  <article class="challenge-card ${isDone ? 'completed' : ''}" data-challenge-id="${item.id}">
                    <div>
                      <div class="card-top">
                        <span class="card-code-name">${escapeHtml(item.name)}</span>
                        <span class="status-badge ${isDone ? 'done' : 'pending'}">${isDone ? 'Concluído ✓' : 'Pendente'}</span>
                      </div>
                      <p>${escapeHtml(item.desc)}</p>
                      <div class="card-task-preview"><strong>Missão:</strong> ${escapeHtml(item.task)}</div>
                    </div>
                    <button type="button" class="card-btn">${isDone ? 'Revisar / Praticar Novamente' : 'Praticar Agora'}</button>
                  </article>`;
              }).join('')}
            </div>
          </div>`;
      }).filter(Boolean).join('');

      container.innerHTML = htmlBlocks || '<div class="empty-state">Nenhum desafio encontrado com os filtros atuais.</div>';

      container.querySelectorAll('.challenge-card').forEach(card => {
        card.addEventListener('click', () => openChallenge(card.getAttribute('data-challenge-id')));
      });
    }

    // ==========================================
    // TROCA DE TRILHA E TEMA
    // ==========================================
    function switchTrack(track) {
      currentTrack = track === 'js' ? 'js' : 'html';
      localStorage.setItem('guia_web_track', currentTrack);
      const isJs = currentTrack === 'js';

      document.body.classList.toggle('track-js', isJs);
      document.body.classList.toggle('track-html', !isJs);

      document.getElementById('logo-badge').textContent = isJs ? 'JS' : '</>';
      document.getElementById('logo-subtitle').textContent = isJs ? 'JavaScript' : 'HTML5';
      document.getElementById('hero-badge').textContent = isJs ? 'Trilha Prática de JavaScript' : 'Trilha Prática de HTML5';
      document.getElementById('hero-title').innerHTML = isJs
        ? 'Aprenda <span class="grad">JavaScript</span> na Prática, Nível por Nível'
        : 'Aprenda <span class="grad">HTML5</span> na Prática, Nível por Nível';
      document.getElementById('hero-desc').textContent = isJs
        ? 'Clique em qualquer conceito, escreva a lógica no desafio interativo e veja o console e o Raio-X em tempo real.'
        : 'Clique em qualquer tag abaixo, escreva o código pedido no desafio interativo e veja o resultado ao vivo.';
      document.getElementById('challenges-title').textContent = isJs
        ? 'Desafios de JavaScript por Nível'
        : 'Desafios de Tags HTML5 por Nível';
      document.getElementById('lab-title').textContent = isJs ? 'Laboratório Livre JavaScript' : 'Laboratório Livre HTML5';
      document.getElementById('lab-desc').textContent = isJs
        ? 'Teste variáveis, funções e arrays livremente e veja a saída no console.'
        : 'Teste qualquer combinação de tags livremente e veja o resultado em tempo real.';
      document.getElementById('free-filename').textContent = isJs ? 'sandbox.js' : 'sandbox.html';

      document.querySelectorAll('[data-switch]').forEach(btn => {
        const target = btn.getAttribute('data-switch');
        btn.classList.remove('active-html', 'active-js');
        btn.setAttribute('aria-selected', String(target === currentTrack));
        if (target === 'html' && !isJs) btn.classList.add('active-html');
        if (target === 'js' && isJs) btn.classList.add('active-js');
      });

      const freeOutputBar = document.getElementById('free-output-bar');
      const freeIframe = document.getElementById('free-iframe');
      const freeConsole = document.getElementById('free-console');
      const clearConsoleBtn = document.getElementById('free-clear-console');

      if (isJs) {
        freeOutputBar.className = 'lab-bar';
        freeOutputBar.firstElementChild.textContent = 'Console de Saída';
        freeIframe.style.display = 'none';
        freeConsole.style.display = 'flex';
        clearConsoleBtn.style.display = 'inline-block';
        freeEditor.value = FREE_JS_DEFAULT;
      } else {
        freeOutputBar.className = 'lab-bar light-bar';
        freeOutputBar.firstElementChild.textContent = 'Pré-visualização do Navegador';
        freeIframe.style.display = 'block';
        freeConsole.style.display = 'none';
        clearConsoleBtn.style.display = 'none';
        freeEditor.value = FREE_HTML_DEFAULT;
      }

      renderProgress();
      renderLevels();
      runFreeLab();
    }

    document.querySelectorAll('[data-switch]').forEach(btn => {
      btn.addEventListener('click', () => switchTrack(btn.getAttribute('data-switch')));
    });

    document.getElementById('theme-toggle').addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark');
      localStorage.setItem('guia_web_theme', isDark ? 'dark' : 'light');
      document.getElementById('icon-moon').style.display = isDark ? 'none' : 'block';
      document.getElementById('icon-sun').style.display = isDark ? 'block' : 'none';
    });

    if (localStorage.getItem('guia_web_theme') === 'dark') {
      document.body.classList.add('dark');
      document.getElementById('icon-moon').style.display = 'none';
      document.getElementById('icon-sun').style.display = 'block';
    }

    document.getElementById('search-input').addEventListener('input', e => {
      searchQuery = e.target.value;
      renderLevels();
    });

    document.querySelectorAll('#level-filters .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#level-filters .filter-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterLevel = btn.getAttribute('data-level');
        renderLevels();
      });
    });

    document.querySelectorAll('#status-filters .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#status-filters .filter-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterStatus = btn.getAttribute('data-status');
        renderLevels();
      });
    });

    // ==========================================
    // RAIO-X DO CÓDIGO E PASSO A PASSO
    // ==========================================
    function getDefaultAnatomy(item, track) {
      if (Array.isArray(item.anatomy) && item.anatomy.length) return item.anatomy;
      if (track === 'html') {
        const tagMatch = item.solution.match(/<([a-z0-9-]+)/i);
        const mainTag = tagMatch ? tagMatch[1].toLowerCase() : 'tag';
        const hasAttr = /<\w+\s+[a-z-]+=/i.test(item.solution);
        const isVoid = /<(img|br|hr|input|meta)\b/i.test(item.solution);
        const list = [
          { token: `<${mainTag}>`, role: 'Abertura', desc: `Inicia o elemento ${mainTag} para o navegador.`, test: c => new RegExp(`<${mainTag}\\b`, 'i').test(c) }
        ];
        if (hasAttr) {
          list.push({ token: 'atributo="valor"', role: 'Atributo', desc: 'Configura propriedades extras (ex.: href, src, type).', test: c => /\s[a-z-]+\s*=\s*["'][^"']*["']/i.test(c) });
        }
        if (!isVoid) {
          list.push({ token: 'conteúdo', role: 'Conteúdo', desc: 'Texto ou elementos internos exibidos na tela.', test: c => new RegExp(`<${mainTag}[^>]*>[^<]*\\S+`, 'i').test(c) });
          list.push({ token: `</${mainTag}>`, role: 'Fechamento', desc: `Encerra o bloco <${mainTag}> para evitar vazamento.`, test: c => new RegExp(`<\\/${mainTag}\\s*>`, 'i').test(c) });
        }
        return list;
      }
      return [
        { token: 'declaração / comando', role: 'Sintaxe', desc: 'Palavra-chave ou chamada que instrui o JavaScript.', test: c => /\b(let|const|function|if|for|while|console\.log|document\.querySelector|localStorage)\b/.test(c) },
        { token: 'argumentos / valor', role: 'Dados', desc: 'Valores, strings, números ou funções passados para a operação.', test: c => /["'`][^"'`]*["'`]|\b\d+\b|\{[\s\S]*\}|\[[\s\S]*\]/.test(c) },
        { token: ';', role: 'Encerramento', desc: 'Finaliza a instrução (boa prática para clareza).', test: c => /;/.test(c) }
      ];
    }

    function getGuideSteps(item, track) {
      if (Array.isArray(item.steps) && item.steps.length) return item.steps;
      const anatomy = getDefaultAnatomy(item, track);
      return anatomy.map((a, idx) => ({
        label: `${idx + 1}. ${a.token}`,
        insert: a.token.includes('=') ? a.token : (track === 'html' && a.token === 'conteúdo' ? 'Texto' : a.token)
      }));
    }

    function analyzeHtmlCode(code, item) {
      const tokens = [];
      const warnings = [];
      const openStack = [];
      const voidTags = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
      const tagRegex = /<\/?([a-zA-Z0-9-]+)([^>]*)>/g;
      let match;
      let lastIndex = 0;

      const pushTextSegment = rawText => {
        const trimmed = rawText.trim();
        if (!trimmed) return;
        const snippet = trimmed.length > 28 ? trimmed.slice(0, 28) + '…' : trimmed;
        tokens.push({ code: snippet, role: 'Texto visível', desc: 'Conteúdo textual renderizado diretamente na tela.' });
      };

      while ((match = tagRegex.exec(code)) !== null) {
        if (match.index > lastIndex) pushTextSegment(code.slice(lastIndex, match.index));
        const fullTag = match[0];
        const tagName = match[1].toLowerCase();
        const attrsStr = match[2] || '';
        const isClosing = fullTag.startsWith('</');
        const isSelfClosing = fullTag.endsWith('/>') || voidTags.has(tagName);

        if (isClosing) {
          tokens.push({ code: fullTag, role: 'Fechamento', desc: `Fecha o elemento <${tagName}> e indica onde ele termina.` });
          const stackIdx = openStack.lastIndexOf(tagName);
          if (stackIdx === -1) warnings.push(`Tag de fechamento ${fullTag} apareceu sem uma abertura <${tagName}> correspondente.`);
          else openStack.splice(stackIdx, 1);
        } else {
          const attrNames = [...attrsStr.matchAll(/([a-zA-Z0-9-]+)\s*=/g)].map(m => m[1].toLowerCase());
          const attrExplain = attrNames.length ? ` com atributo${attrNames.length > 1 ? 's' : ''} ${attrNames.map(a => `"${a}"`).join(', ')}` : '';
          tokens.push({
            code: fullTag,
            role: isSelfClosing ? 'Tag vazia' : 'Abertura',
            desc: isSelfClosing ? `Elemento autocontido <${tagName}>${attrExplain}; não precisa fechar.` : `Abre o elemento <${tagName}>${attrExplain}.`
          });
          if (!isSelfClosing) openStack.push(tagName);
        }
        lastIndex = tagRegex.lastIndex;
      }

      if (lastIndex < code.length) pushTextSegment(code.slice(lastIndex));
      if (openStack.length) warnings.push(`Falta fechar: ${openStack.map(t => `</${t}>`).join(', ')}.`);
      if (/<[a-zA-Z0-9-]+[^>]*$/.test(code)) warnings.push('Há uma tag incompleta sem o símbolo ">" no final.');

      const logic = `Lógica HTML: o navegador lê de cima para baixo e monta a árvore DOM. Aqui o foco é "${item.name}" — ${item.desc.charAt(0).toLowerCase() + item.desc.slice(1)}`;
      return { tokens, warnings, logic };
    }

    function analyzeJsCode(code, item) {
      const tokens = [];
      const warnings = [];
      const rules = [
        { re: /\bconst\b/g, code: 'const', role: 'Constante', desc: 'Cria uma referência fixa (não pode ser reatribuída).' },
        { re: /\blet\b/g, code: 'let', role: 'Variável', desc: 'Cria uma variável de bloco que pode mudar de valor.' },
        { re: /\bfunction\b/g, code: 'function', role: 'Função', desc: 'Define um bloco reutilizável de código.' },
        { re: /=>/g, code: '=>', role: 'Arrow fn', desc: 'Sintaxe curta de função (arrow function) do ES6+.' },
        { re: /\bif\b/g, code: 'if', role: 'Condição', desc: 'Executa o bloco apenas se a expressão for verdadeira.' },
        { re: /\belse\b/g, code: 'else', role: 'Alternativa', desc: 'Caminho executado quando a condição do if é falsa.' },
        { re: /\bfor\b|\bwhile\b/g, code: 'for/while', role: 'Laço', desc: 'Repete instruções enquanto a condição for atendida.' },
        { re: /\breturn\b/g, code: 'return', role: 'Retorno', desc: 'Devolve um valor de dentro da função.' },
        { re: /console\.log/g, code: 'console.log()', role: 'Saída', desc: 'Imprime valores no console para depuração.' },
        { re: /\.(map|filter|forEach|push|pop)\b/g, code: '.método()', role: 'Array', desc: 'Método nativo para transformar, filtrar ou alterar listas.' },
        { re: /document\.querySelector/g, code: 'querySelector()', role: 'DOM', desc: 'Busca o primeiro elemento HTML pelo seletor CSS.' },
        { re: /addEventListener/g, code: 'addEventListener()', role: 'Evento', desc: 'Reage a ações do usuário como clique ou digitação.' },
        { re: /localStorage/g, code: 'localStorage', role: 'Storage', desc: 'Guarda pares chave/valor persistentes no navegador.' },
        { re: /(?<![=!<>])=(?![=])/g, code: '=', role: 'Atribuição', desc: 'Guarda o valor da direita no identificador da esquerda.' }
      ];

      const seen = new Set();
      rules.forEach(r => {
        if (r.re.test(code) && !seen.has(r.code)) {
          seen.add(r.code);
          tokens.push({ code: r.code, role: r.role, desc: r.desc });
        }
      });

      if ((code.match(/'/g) || []).length % 2 !== 0) warnings.push("Há uma aspa simples (') aberta sem fechamento.");
      if ((code.match(/"/g) || []).length % 2 !== 0) warnings.push('Há uma aspa dupla (") aberta sem fechamento.');
      if ((code.match(/`/g) || []).length % 2 !== 0) warnings.push('Há uma crase (`) aberta sem fechamento.');

      const parens = (code.match(/\(/g) || []).length - (code.match(/\)/g) || []).length;
      const braces = (code.match(/\{/g) || []).length - (code.match(/\}/g) || []).length;
      if (parens > 0) warnings.push(`Falta fechar ${parens} parêntese(s) ")".`);
      if (braces > 0) warnings.push(`Falta fechar ${braces} chave(s) "}".`);

      const logic = `Lógica JS: o motor executa instruções em sequência e avalia expressões. Aqui você pratica "${item.name}" — ${item.desc.charAt(0).toLowerCase() + item.desc.slice(1)}`;
      return { tokens, warnings, logic };
    }

    function updateModalXray() {
      if (!activeChallenge) return;
      const code = modalEditor.value;
      const anatomy = getDefaultAnatomy(activeChallenge, currentTrack);

      let matchedCount = 0;
      document.getElementById('modal-anatomy-legend').innerHTML = anatomy.map(a => {
        const ok = Boolean(code.trim()) && a.test(code);
        if (ok) matchedCount++;
        return `
          <div class="anatomy-item ${ok ? 'matched' : ''}">
            <span class="anatomy-token">${escapeHtml(a.token)}</span>
            <span class="anatomy-flag">${ok ? 'OK ✓' : escapeHtml(a.role)}</span>
          </div>`;
      }).join('');
      document.getElementById('anatomy-progress').textContent = `${matchedCount}/${anatomy.length}`;

      document.querySelectorAll('#modal-guide-chips .guide-chip').forEach((chip, idx) => {
        const a = anatomy[idx];
        const ok = a && Boolean(code.trim()) && a.test(code);
        chip.classList.toggle('matched', ok);
      });

      const logicEl = document.getElementById('modal-xray-logic');
      const warnEl = document.getElementById('modal-xray-warnings');
      const tokensEl = document.getElementById('modal-xray-tokens');
      const countEl = document.getElementById('xray-token-count');

      if (!code.trim()) {
        logicEl.textContent = `Transcreva o código fantasma no editor ou clique em um bloco de "O que escrever" acima. Dica: ${activeChallenge.hint}`;
        warnEl.innerHTML = '';
        tokensEl.innerHTML = `<div class="xray-token-card"><span class="xray-token-code">Aguardando código…</span><span class="xray-token-desc">Cada tag, palavra-chave ou símbolo que você escrever aparecerá explicado aqui.</span></div>`;
        countEl.textContent = '0 partes detectadas';
        return;
      }

      const analysis = currentTrack === 'html'
        ? analyzeHtmlCode(code, activeChallenge)
        : analyzeJsCode(code, activeChallenge);

      logicEl.textContent = analysis.logic;
      warnEl.innerHTML = analysis.warnings.map(w => `<div class="xray-warning-item">⚠ ${escapeHtml(w)}</div>`).join('');
      countEl.textContent = `${analysis.tokens.length} parte${analysis.tokens.length === 1 ? '' : 's'} detectada${analysis.tokens.length === 1 ? '' : 's'}`;

      tokensEl.innerHTML = analysis.tokens.length
        ? analysis.tokens.map(t => `
          <div class="xray-token-card">
            <div class="xray-token-head">
              <span class="xray-token-code">${escapeHtml(t.code)}</span>
              <span class="xray-token-role">${escapeHtml(t.role)}</span>
            </div>
            <span class="xray-token-desc">${escapeHtml(t.desc)}</span>
          </div>`).join('')
        : `<div class="xray-token-card"><span class="xray-token-code">Expressão livre</span><span class="xray-token-desc">Continue escrevendo a sintaxe esperada.</span></div>`;
    }

    function renderGuideChips(item) {
      const chipsEl = document.getElementById('modal-guide-chips');
      const steps = getGuideSteps(item, currentTrack);
      chipsEl.innerHTML = steps.map((s, idx) => `
        <button type="button" class="guide-chip" data-insert="${escapeHtml(s.insert)}" title="Inserir no editor">
          <span>${idx + 1}.</span>
          <code>${escapeHtml(s.insert)}</code>
        </button>`).join('');

      chipsEl.querySelectorAll('.guide-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          const textToInsert = btn.getAttribute('data-insert') || '';
          const start = modalEditor.selectionStart;
          const end = modalEditor.selectionEnd;
          const current = modalEditor.value;
          const needsSpace = current.length > 0 && !/\s$/.test(current.slice(0, start)) && currentTrack === 'js';
          const insertion = (needsSpace ? ' ' : '') + textToInsert;
          modalEditor.value = current.slice(0, start) + insertion + current.slice(end);
          const nextPos = start + insertion.length;
          modalEditor.setSelectionRange(nextPos, nextPos);
          modalEditor.focus();
          if (currentTrack === 'html') updateModalHtmlPreview();
          updateGhostOverlay();
          updateModalXray();
        });
      });
    }

    // ==========================================
    // MODAL DE DESAFIO
    // ==========================================
    function openChallenge(id) {
      const item = getItems().find(i => i.id === id);
      if (!item) return;
      activeChallenge = item;
      const isDone = getDone().includes(item.id);
      const lvlMeta = LEVEL_INFO[item.level];

      document.getElementById('modal-title').textContent = item.name;
      const lvlBadge = document.getElementById('modal-level-badge');
      lvlBadge.textContent = lvlMeta.name;
      lvlBadge.className = `level-badge ${lvlMeta.cls}`;

      const statusBadge = document.getElementById('modal-status-badge');
      statusBadge.textContent = isDone ? 'Concluído ✓' : 'Pendente';
      statusBadge.className = `status-badge ${isDone ? 'done' : 'pending'}`;

      document.getElementById('modal-explain').textContent = item.desc;
      document.getElementById('modal-task').textContent = item.task;
      document.getElementById('modal-editor-label').textContent = currentTrack === 'html' ? 'desafio.html' : 'desafio.js';

      currentGhostTarget = String(item.solution || '').trim();
      modalEditor.value = isDone ? item.solution : '';
      applyGhostVisibility();
      updateGhostOverlay();
      modalHint.className = 'hint-box';
      modalHint.innerHTML = '';
      modalFeedback.className = 'feedback-box';
      modalFeedback.innerHTML = '';

      if (currentTrack === 'html') {
        document.getElementById('modal-output-bar').className = 'lab-bar light-bar';
        document.getElementById('modal-output-bar').firstElementChild.textContent = 'Preview ao Vivo';
        modalIframe.style.display = 'block';
        modalConsole.style.display = 'none';
        updateModalHtmlPreview();
      } else {
        document.getElementById('modal-output-bar').className = 'lab-bar';
        document.getElementById('modal-output-bar').firstElementChild.textContent = 'Console de Saída';
        modalIframe.style.display = 'none';
        modalConsole.style.display = 'flex';
        modalConsole.innerHTML = '<div class="console-empty">// Clique em "Verificar Código" para executar e validar...</div>';
      }

      renderGuideChips(item);
      updateModalXray();

      modal.classList.add('open');
      document.body.classList.add('modal-open');
      setTimeout(() => modalEditor.focus(), 100);
    }

    function closeModal() {
      modal.classList.remove('open');
      document.body.classList.remove('modal-open');
      activeChallenge = null;
    }

    function buildReadableHtmlPreview(rawCode) {
      const code = String(rawCode || '');
      const trimmed = code.trim();
      const baseStyles = `
        body { font-family: Arial, sans-serif; padding: 16px; color: #0f172a; line-height: 1.5; margin: 0; }
        table { border-collapse: collapse; width: 100%; margin-top: 8px; }
        th, td { border: 1px solid #cbd5e1; padding: 8px 10px; text-align: left; }
        th { background: #f1f5f9; }
        input, textarea, button { font-family: inherit; padding: 6px 10px; border-radius: 6px; border: 1px solid #94a3b8; }
        button { background: #e34f26; color: #fff; border-color: #e34f26; cursor: pointer; }
        .doc-inspector { margin-top: 14px; padding: 12px; border-radius: 10px; background: #f8fafc; border: 1px dashed #94a3b8; font-size: 13px; color: #334155; }
        .doc-inspector code { background: #e2e8f0; padding: 2px 6px; border-radius: 4px; color: #0f172a; }
      `;

      const bodyMatch = code.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
      const titleMatch = code.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
      const langMatch = code.match(/<html\b[^>]*lang\s*=\s*["']([^"']+)["']/i);
      const charsetMatch = code.match(/<meta\b[^>]*charset\s*=\s*["']([^"']+)["']/i);
      const hasDoctype = /<!DOCTYPE\s+html>/i.test(code);

      const docBadges = [];
      if (hasDoctype) docBadges.push('<code>&lt;!DOCTYPE html&gt;</code> HTML5 ativo');
      if (langMatch) docBadges.push(`idioma <code>${escapeHtml(langMatch[1])}</code>`);
      if (charsetMatch) docBadges.push(`charset <code>${escapeHtml(charsetMatch[1])}</code>`);
      if (titleMatch && titleMatch[1].trim()) docBadges.push(`aba: <strong>${escapeHtml(titleMatch[1].trim())}</strong>`);

      const inspectorHtml = docBadges.length
        ? `<div class="doc-inspector"><strong>Metadados detectados:</strong> ${docBadges.join(' • ')}</div>`
        : '';

      if (bodyMatch) {
        return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><style>${baseStyles}</style></head><body>${bodyMatch[1]}${inspectorHtml}</body></html>`;
      }

      if (/^<head\b/i.test(trimmed) && !/<body\b/i.test(code)) {
        return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><style>${baseStyles}</style></head><body><p style="color:#64748b;font-size:13px;">Conteúdo do <code>&lt;head&gt;</code> não aparece direto na tela, mas o navegador lê:</p><pre style="background:#0f172a;color:#f8fafc;padding:12px;border-radius:8px;overflow:auto;font-size:12px;">${escapeHtml(trimmed)}</pre>${inspectorHtml}</body></html>`;
      }

      if (/^<!DOCTYPE\s+html>/i.test(trimmed) && !/<[a-z]+[^>]*>[\s\S]*<\/[a-z]+>/i.test(code.replace(/<!DOCTYPE\s+html>/i, ''))) {
        return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><style>${baseStyles}</style></head><body>${inspectorHtml || '<p style="color:#64748b;">Documento HTML5 declarado.</p>'}</body></html>`;
      }

      return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><style>${baseStyles}</style></head><body>${code}${inspectorHtml}</body></html>`;
    }

    function updateModalHtmlPreview() {
      modalIframe.srcdoc = buildReadableHtmlPreview(modalEditor.value);
    }

    function runConsoleCode(code, targetEl) {
      targetEl.innerHTML = '';
      if (!code.trim()) {
        targetEl.innerHTML = '<div class="console-empty">// Digite algum código JavaScript acima.</div>';
        return;
      }
      const addLine = (type, text) => {
        const div = document.createElement('div');
        div.className = 'console-line' + (type === 'log' ? '' : ' ' + type);
        div.textContent = (type === 'error' ? '✖ ' : type === 'return' ? '← ' : '> ') + text;
        targetEl.appendChild(div);
      };
      const oLog = console.log, oErr = console.error;
      console.log = (...a) => addLine('log', a.map(formatValue).join(' '));
      console.error = (...a) => addLine('error', a.map(formatValue).join(' '));
      try {
        const res = eval(code);
        if (res !== undefined) addLine('return', formatValue(res));
        if (!targetEl.children.length) targetEl.innerHTML = '<div class="console-empty">// Executado sem saídas no console.</div>';
      } catch (err) {
        addLine('error', `${err.name}: ${err.message}`);
      } finally {
        console.log = oLog;
        console.error = oErr;
      }
    }

    function verifyChallenge() {
      if (!activeChallenge) return;
      const code = modalEditor.value.trim();

      if (currentTrack === 'html') updateModalHtmlPreview();
      else runConsoleCode(code, modalConsole);

      if (!code) {
        modalFeedback.className = 'feedback-box show error';
        modalFeedback.textContent = '⚠ Escreva o código no editor antes de verificar!';
        return;
      }

      if (activeChallenge.validate(code)) {
        markDone(activeChallenge.id);
        renderProgress();
        renderLevels();
        const badge = document.getElementById('modal-status-badge');
        badge.textContent = 'Concluído ✓';
        badge.className = 'status-badge done';

        modalFeedback.className = 'feedback-box show success';
        modalFeedback.innerHTML = `<span>🎉 Parabéns! Código correto — "${escapeHtml(activeChallenge.name)}" marcado como Concluído!</span>`;
        showToast(`Desafio "${activeChallenge.name}" concluído!`);
      } else {
        modalFeedback.className = 'feedback-box show error';
        modalFeedback.textContent = '✖ Ainda não está exatamente como pedido. Revise o enunciado ou clique em "Ver Dica".';
      }
    }

    modalEditor.addEventListener('input', () => {
      if (currentTrack === 'html') updateModalHtmlPreview();
      updateGhostOverlay();
      updateModalXray();
    });

    modalEditor.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        verifyChallenge();
      }
    });

    document.getElementById('btn-show-hint').addEventListener('click', () => {
      if (!activeChallenge) return;
      modalHint.innerHTML = `<strong>Dica:</strong> ${escapeHtml(activeChallenge.hint)}`;
      modalHint.classList.add('show');
    });

    document.getElementById('btn-show-solution').addEventListener('click', () => {
      if (!activeChallenge) return;
      modalEditor.value = activeChallenge.solution;
      if (currentTrack === 'html') updateModalHtmlPreview();
      else runConsoleCode(modalEditor.value, modalConsole);
      updateGhostOverlay();
      updateModalXray();
      showToast('Solução carregada — agora clique em "Verificar Código"!');
    });

    document.getElementById('btn-reset-challenge').addEventListener('click', () => {
      if (!activeChallenge) return;
      modalEditor.value = '';
      modalHint.className = 'hint-box';
      modalHint.innerHTML = '';
      modalFeedback.className = 'feedback-box';
      modalFeedback.innerHTML = '';
      if (currentTrack === 'html') updateModalHtmlPreview();
      else modalConsole.innerHTML = '<div class="console-empty">// Editor resetado. Digite seu código e clique em "Verificar Código".</div>';
      updateGhostOverlay();
      updateModalXray();
      modalEditor.focus();
      showToast('Desafio resetado!');
    });

    document.getElementById('btn-verify-code').addEventListener('click', verifyChallenge);
    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    window.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

    // ==========================================
    // LABORATÓRIO LIVRE
    // ==========================================
    const freeEditor = document.getElementById('free-editor');
    const freeIframe = document.getElementById('free-iframe');
    const freeConsole = document.getElementById('free-console');

    function runFreeLab() {
      if (currentTrack === 'html') {
        freeIframe.srcdoc = buildReadableHtmlPreview(freeEditor.value);
      } else {
        runConsoleCode(freeEditor.value, freeConsole);
      }
    }

    freeEditor.addEventListener('input', () => { if (currentTrack === 'html') runFreeLab(); });
    freeEditor.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runFreeLab(); }
    });
    document.getElementById('free-run-btn').addEventListener('click', runFreeLab);
    document.getElementById('free-reset-btn').addEventListener('click', () => {
      freeEditor.value = currentTrack === 'html' ? FREE_HTML_DEFAULT : FREE_JS_DEFAULT;
      runFreeLab();
      showToast('Exemplo restaurado!');
    });
    document.getElementById('free-clear-btn').addEventListener('click', () => {
      freeEditor.value = '';
      runFreeLab();
      showToast('Editor limpo.');
    });
    document.getElementById('free-clear-console').addEventListener('click', () => {
      freeConsole.innerHTML = '<div class="console-empty">// Console limpo.</div>';
    });

    // ==========================================
    // INICIALIZAÇÃO
    // ==========================================
    window.addEventListener('DOMContentLoaded', () => {
      switchTrack(currentTrack);
    });