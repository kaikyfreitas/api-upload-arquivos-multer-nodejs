# API para Upload de Arquivos com Multer e Node.js

![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=nodedotjs)
![Express.js](https://img.shields.io/badge/Express.js-4.18-lightgrey?logo=express)
![Multer](https://img.shields.io/badge/Multer-1.4.5-orange)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

Uma aplicação back-end com Node.js e Express que implementa uma rota para o upload de arquivos. A aplicação utiliza o middleware **Multer** para processar `multipart/form-data`, salvando os arquivos enviados em uma pasta no servidor.

## ✨ Features

-   **Endpoint de Upload:** Uma rota `POST` dedicada para receber e processar arquivos.
-   **Armazenamento em Disco:** Salva os arquivos enviados em uma pasta local (`/uploads`).
-   **Nomes de Arquivo Únicos:** Renomeia os arquivos no momento do upload para evitar conflitos e sobreposição de nomes.
-   **Serviço de Arquivos Estáticos:** Uma rota `GET` permite visualizar os arquivos que foram enviados.
-   **Interface Simples:** Inclui um formulário HTML básico para facilitar os testes de upload.

## 📦 Instalação e Configuração

1.  **Clone o repositório e instale as dependências:**
    ```bash
    git clone <URL_DO_SEU_REPOSITORIO>
    cd api-upload-arquivos-multer-nodejs
    npm install
    ```

2.  Nenhuma configuração de variáveis de ambiente é necessária.

## ▶️ Como Executar

```bash
npm run dev