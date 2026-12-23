# Gestor Fácil Front-end

Interface em React do **Gestor Fácil**, sistema que estou desenvolvendo para ajudar prestadores de serviço a organizar clientes, veículos, ordens de serviço e garantias.

O projeto começou pensando em oficina mecânica, a partir da dificuldade de um amigo para controlar os carros que chegavam, os orçamentos e as garantias em papel. A ideia é começar simples, resolver bem esse fluxo e depois adaptar para outros tipos de prestador.

Este repositório é o front-end. A API em Laravel fica em [oficina-api](https://github.com/deivson04/oficina-api).

## Status do projeto

O front-end está em desenvolvimento. As telas de autenticação e a primeira versão do dashboard já estão montadas. As telas de clientes, veículos, ordens de serviço e garantias entram nas próximas etapas, junto com as tabelas e rotas da API.

## Tecnologias

- React 19
- Vite
- JavaScript
- Fetch API
- Componentes com `useState`

Estou mantendo o código simples de propósito: componentes pequenos, estado local com `useState` e as chamadas para a API concentradas no `AuthService`. Não vi necessidade de Redux ou biblioteca de rotas neste momento.

## Telas atuais

- Login
- Cadastro
- Esqueci minha senha
- Redefinir senha em um formulário só, com e-mail, token e nova senha
- Dashboard inicial após o login

O dashboard já mostra a estrutura dos indicadores que quero acompanhar: clientes, veículos, ordens abertas e garantias ativas. Os números ainda estão zerados porque essas tabelas ainda serão criadas na API. Preferi deixar assim a inventar dado que não existe.

## Como funciona o fluxo

1. O usuário faz login e cai no dashboard.
2. Se esquecer a senha, informa o e-mail na tela de recuperação.
3. A API responde com uma mensagem genérica, sem dizer se o e-mail está cadastrado.
4. Com o token recebido, o usuário redefine a senha em um formulário único.
5. Depois da troca, volta para o login e entra com a senha nova.

A validação do front-end serve para orientar o usuário e evitar chamada desnecessária. A validação de verdade, principalmente a do token, acontece no Laravel.

## Estrutura do projeto

```text
src/
  components/
    Login.jsx
    Register.jsx
    ForgotPassword.jsx
    ResetPassword.jsx
    Dashboard.jsx
  services/
    AuthService.js
  App.jsx
```

A navegação entre as telas é controlada por estado no `App.jsx`. Para o tamanho atual do projeto, isso está resolvendo bem e deixa o fluxo fácil de acompanhar.

## Como rodar localmente

Clone o projeto:

```bash
git clone https://github.com/deivson04/oficina-front.git
cd oficina-front
```

Instale as dependências:

```bash
npm install
```

Crie um arquivo `.env` na raiz do projeto apontando para a API:

```env
VITE_API_URL=http://localhost:8000/api
```

Rode o front-end:

```bash
npm run dev
```

Para testar o fluxo completo, a API em Laravel também precisa estar rodando.

## Próximos passos

- Manter a sessão ao atualizar a página
- Ligar o botão Sair no logout da API
- Criar a tela de clientes
- Criar a tela de veículos com busca pela placa
- Criar ordens de serviço com orçamento, aprovação, execução e entrega
- Mostrar garantias ativas e dias restantes
- Buscar os números reais do dashboard na API
- Adicionar testes nas telas principais

## Autor

Desenvolvido por **Deivson Araujo**.

Este projeto faz parte da minha evolução como desenvolvedor. Minha base é mais forte no back-end, então estou usando o Gestor Fácil também para praticar React com calma, código simples e um problema real para resolver.
