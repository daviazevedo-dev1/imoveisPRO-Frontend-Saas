# ImóveisPRO 🏡 - Frontend

Este é o repositório do frontend para a plataforma ImóveisPRO, um portal imobiliário completo para listagem, busca e filtro de imóveis. A interface foi construída com foco em um design moderno, responsivo e uma experiência de usuário intuitiva.

![Demonstração da Home Page](https://i.imgur.com/3c514572-9bfd-437d-b625-4be71de1b6d3.png) 
*(Dica: Grave um GIF rápido da navegação e substitua esta imagem para uma demonstração ainda mais profissional!)*

---

## ✨ Funcionalidades Principais

* **Catálogo de Imóveis:** Visualização em grade com paginação.
* **Busca e Filtragem Avançada:** Filtre imóveis por bairro, rua, CEP e faixa de preço.
* **Página de Detalhes:** Visualização completa de cada imóvel com todas as informações.
* **Design Responsivo:** Totalmente funcional em desktops, tablets e celulares.
* **Painel de Admin:** Interface para gerenciar os imóveis (requer login).
* **Notificações Toast:** Feedback visual moderno para ações do usuário.

---

## 🚀 Tecnologias Utilizadas

* **React** (com Vite)
* **TypeScript**
* **React Router** para roteamento
* **Axios** para requisições à API
* **React Icons** para iconografia
* **React Hot Toast** para notificações

---

## ⚙️ Como Rodar o Projeto Localmente

Siga os passos abaixo para executar o frontend na sua máquina.

### Pré-requisitos

* [Node.js](https://nodejs.org/) (versão 18.x ou superior)
* `npm` ou `yarn`
* O [backend do ImóveisPRO](https://github.com/SEU-USUARIO/imoveis-pro-backend) deve estar rodando em paralelo.

### Instalação e Execução

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/SEU-USUARIO/imoveis-pro-frontend.git](https://github.com/SEU-USUARIO/imoveis-pro-frontend.git)
    ```

2.  **Navegue até a pasta do projeto:**
    ```bash
    cd imoveis-pro-frontend
    ```

3.  **Instale as dependências:**
    ```bash
    npm install
    ```

4.  **Crie o arquivo de variáveis de ambiente:**
    * Crie uma cópia do arquivo `.env.example` (se você criar um) ou crie um novo arquivo chamado `.env.local` na raiz do projeto.
    * Adicione a seguinte variável, apontando para o seu backend local:
        ```
        VITE_API_URL=http://localhost:3001
        ```

5.  **Inicie a aplicação:**
    ```bash
    npm run dev
    ```

A aplicação estará disponível em `http://localhost:5173`.