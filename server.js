const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORTA = 3000;

// Libera a segurança CORS para o seu Live Server conseguir conversar com este backend
app.use(cors());

// Rota principal que vai buscar os sites na internet
app.get('/buscar', async (req, res) => {
    // Pega o link que o seu site mandou na URL
    const linkDoSite = req.query.url;

    if (!linkDoSite) {
        return res.status(400).json({ erro: 'Nenhuma URL foi fornecida.' });
    }

    try {
        console.log(`Buscando o site: ${linkDoSite}`);
        
        // O Axios finge ser um navegador real para não ser bloqueado por sites como o G1
        const resposta = await axios.get(linkDoSite, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            }
        });

        // Devolve o texto HTML inteiro de volta para o seu site ler
        res.send(resposta.data);
        
    } catch (erro) {
        console.error('Erro ao buscar o site:', erro.message);
        res.status(500).json({ erro: 'Falha ao acessar o link solicitado.' });
    }
});

// Liga a "tomada" do servidor
app.listen(PORTA, () => {
    console.log(`🚀 Servidor rodando lindamente na porta ${PORTA}`);
    console.log(`Pronto para buscar sites sem dar erro de CORS!`);
});