const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3003;

// --- Configuração do Multer ---

// Define a pasta onde os arquivos serão salvos
const uploadDir = 'uploads/';
// Cria a pasta 'uploads' se ela não existir
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}

// Configura o armazenamento (storage) do Multer
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir); // Onde salvar o arquivo
    },
    filename: function (req, file, cb) {
        // Cria um nome de arquivo único para evitar sobreposição
        // Ex: 17123456789-minha-imagem.png
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname);
    }
});

// Inicializa o Multer com a configuração de armazenamento
const upload = multer({ storage: storage });

// --- Middlewares ---

// Serve a página HTML estática
app.use(express.static('public'));
// Serve os arquivos da pasta 'uploads' estaticamente
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- Rotas ---

// Rota principal (não estritamente necessário)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Rota para o upload do arquivo
// 'upload.single('arquivo')' é o middleware do Multer.
// 'arquivo' deve ser o mesmo 'name' do input no formulário HTML.
app.post('/upload', upload.single('arquivo'), (req, res) => {
    // Se o middleware rodar com sucesso, req.file conterá as informações do arquivo
    if (!req.file) {
        return res.status(400).send('Nenhum arquivo foi enviado.');
    }

    console.log('Arquivo recebido:', req.file);

    // Envia uma resposta de sucesso para o cliente
    const filePath = `http://localhost:${PORT}/uploads/${req.file.filename}`;
    res.send(`<h1>Upload realizado com sucesso!</h1><p>Seu arquivo está disponível em: <a href="${filePath}" target="_blank">${filePath}</a></p>`);
});

app.listen(PORT, () => {
    console.log(`✅ Servidor de upload rodando em http://localhost:${PORT}`);
});