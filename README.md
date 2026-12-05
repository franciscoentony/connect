![Banner](docs/assets/banner-connect.png)

# Connect

> O Connect é um sistema de gerenciamento de doações que conecta doadores a campanhas de arrecadação, com ONGs servindo como ponte. Ele elimina o receio que pessoas podem ter ao quererem doar itens aos necessitados e se sentirem vítimas de exploração.

## Índice

- [Connect](#connect)
  - [Índice](#índice)
  - [Sobre o Projeto](#sobre-o-projeto)
  - [Funcionalidades](#funcionalidades)
  - [Demonstração](#demonstração)
  - [Tecnologias Utilizadas](#tecnologias-utilizadas)
  - [Pré-requisitos](#pré-requisitos)
  - [Instalação](#instalação)
  - [Como Usar](#como-usar)
  - [Estrutura do Projeto](#estrutura-do-projeto)
  - [Testes](#testes)
  - [Roadmap](#roadmap)
  - [Como Contribuir](#como-contribuir)
  - [Licença](#licença)
  - [Autores](#autores)
  - [Contato](#contato)

## Sobre o Projeto

Com o objetivo de eliminar o receio de pessoas para doar itens aos necessitados, o Connect é destinado a doadores, ou possíveis doadores, que querem tornar a vida de pessoas carentes melhor.

## Funcionalidades

- [x] Criar Conta
- [x] Efetuar Login
- [ ] Cadastro como ONG ou Instituição (falta a validação de CNPJ)
- [x] Cadastro como Doador Individual
- [x] Cadastro de Nova Campanha Através de Contas do Tipo ONG ou Instituição
- [ ] Realizar Doação Para Uma Campanha (falta integrar gateway de pagamento para contabilizar com métricas reais)
- [x] Exibir Perfis
- [x] Alterar Conta
- [ ] Criador da Campanha Pode Realizar Atualizações Sobre Andamento da Campanha
- [x] Conta do Tipo ONG ou Instituição Terá Painel Dashboard Com Gráficos para Exibir Dados Sobre a(s) Campanha(s)
- [ ] Contatar Criador de Determinada Campanha

## Demonstração

<!-- TODO: substituir pelos assets reais do projeto (GIF, screenshots ou link de deploy) -->

![Screenshot](docs/assets/screens/homepage-connect.png)
![Screenshot](docs/assets/screens/campanhas-connect.png)
![Screenshot](docs/assets/screens/detalhe-campanha-connect.png)
![Screenshot](docs/assets/screens/detalhe-dashboard-connect.png)

🔗 [Acesse a demo online](https://connect-ecru-one.vercel.app/)

## Tecnologias Utilizadas

| Camada         | Tecnologia                                                                   |
| -------------- | ---------------------------------------------------------------------------- |
| Front-end      | Next.JS / React.js / TailwindCSS / HeroUI                                    |
| API            | Route Handlers do Next.js / bycript / jose (JWT) / node-pg-migrate / Swagger |
| Banco de Dados | PostgreSQL                                                                   |
| Infraestrutura | Docker / Vercel                                                              |

## Pré-requisitos

Antes de começar, você precisa ter instalado:

- [Node.js](https://nodejs.org/) (versão >= 18)
- [Git](https://git-scm.com/)
- [Docker](https://www.docker.com/)

## Instalação

```bash
# Clone o repositório
git clone https://github.com/franciscoentony/connect.git

# Acesse a pasta do projeto
cd connect

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env
```

> Para o passo a passo completo de configuração, consulte [docs/INSTALL.md](docs/INSTALL.md).

## Como Usar

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Por padrão, a aplicação estará disponível em `http://localhost:3000`.

<!-- TODO: adicionar exemplos práticos de uso (fluxo de cadastro, criação de campanha, doação) e prints de tela -->

## Estrutura do Projeto

```
connect/
├── .claude/            # Definição de skills e agents
├── .impaccable/        # Definição de regras de layout / design e revisor baseado na ideia central do projeto
├── src/                # Código-fonte da aplicação
├── docs/               # Documentação técnica (arquitetura, API, requisitos)
├── infra/              #  Configuração e criação do Database, migrations e compose.yaml
├── public/             # Assets do projeto (logo e variantes, artes...)
├── tests/              # Testes automatizados
├── .github/            # Templates de issues, PRs e workflows CI/CD
├── .env.example        # Exemplo de variáveis de ambiente
├── CONTRIBUTING.md
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── .dockerignore
├── .env.example
├── .gitignore
├── .nvmrc
├── .prettierignore
├── CLAUDE.md
├── DESIGN.md
├── jest.config.js
├── jsconfig.json
├── next.config.mjs
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── PRODUCT.md
└── README.md

```

## Testes

```bash
npm run test
npm run test:watch      # Roda os testes continuamente
```

## Roadmap

- [x] MVP funcional
- [ ] Cobertura completa de testes automatizados
- [ ] Suporte a múltiplos idiomas
- [x] Deploy em produção

Veja as [issues abertas](https://github.com/franciscoentony/connect/issues) para propostas e melhorias futuras.

## Como Contribuir

Contribuições são bem-vindas! Consulte o guia [CONTRIBUTING.md](CONTRIBUTING.md) antes de enviar um Pull Request.

## Licença

Distribuído sob a licença MIT. Veja [LICENSE](LICENSE) para mais informações.

## Autores

- [Francisco Entony](https://github.com/franciscoentony)

## Contato

Dúvidas ou sugestões? Abra uma [issue](https://github.com/franciscoentony/connect/issues) ou entre em contato por [e-mail](franciscoentonydev@gmail.com)
Linkedin: [Acesse meu Linkedin](https://www.linkedin.com/in/franciscoentony)
