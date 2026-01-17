const http = require ('http');

const Salmos = `
    <h1>Salmos 56:8 -Capítulo 1</h1>
    <p>Conheces bem todas as minhas angústias, recolheste minhas lágrimas num jarro e em teu livro registrasse cada uma delas.</p>
    <br>
    <small> Aplicação rodando em docker com Node.js</small>
`;


http.createServer((req, res) => {
    res.writeHead(200, { 'Contem-Type': 'texthtml; charset=uft-8'});
    res.end(Salmos);
}).listen(3000);