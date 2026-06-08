Pokédex TypeScript Lite
Sobre o Projeto

O Pokédex TypeScript Lite é uma aplicação desenvolvida em Node.js com TypeScript que consulta dados da PokeAPI e organiza Pokémon em um catálogo local persistido em arquivo JSON.

O projeto foi desenvolvido como atividade avaliativa do módulo de Back-End com Node.js e TypeScript.

Objetivo

Praticar:

Node.js
JavaScript Back-End
TypeScript
Interfaces
Classes
Programação Orientada a Objetos
Async/Await
Promises
Fetch API
Tratamento de Erros
Métodos de Array
GitFlow
GitHub
Kanban
Tecnologias Utilizadas
Node.js
TypeScript
TSX
PokeAPI
Git
GitHub
Pré-requisitos
Node.js instalado
Git instalado
NPM instalado
Instalação

Clone o repositório:

git clone https://github.com/Druago/pokedex-typescript-lite

Entre na pasta:

cd pokedex-typescript-lite

Instale as dependências:

npm install
Execução
npm run dev

Compilar projeto:

npm run build
Estrutura do Projeto
src/
├── controllers/
├── services/
├── models/
├── utils/
└── main.ts
Funcionalidades
Buscar Pokémon por nome
Buscar Pokémon por ID
Consumir API externa
Mapear JSON da API
Salvar Pokémon localmente
Evitar duplicidade
Listar catálogo
Remover Pokémon
Persistir dados em pc_box.json
Métodos de Array Utilizados
map

Transformação dos tipos retornados pela API.

find

Busca dos atributos HP, Attack e Defense.

some

Validação de duplicidade.

filter

Remoção de Pokémon.

forEach

Listagem do catálogo.

Exemplos de Execução
Busca válida

Entrada:

pikachu

Saída:

[OK] pikachu adicionado ao catálogo.
#25 - pikachu | Tipos: electric | Altura: 4 | Peso: 60
Busca inválida

Entrada:

pokemon-inexistente

Saída:

[ERRO] Pokémon não encontrado.
Duplicidade

Entrada:

Adicionar Pikachu duas vezes

Saída:

[AVISO] pikachu já está no catálogo.
Remoção

Entrada:

Remover ID 25

Saída:

[OK] Pokémon removido do catálogo.
Conceitos Aplicados
Interfaces
PokemonApiResponse
PokemonResumo
Classes
PokeApiService
BoxService
TerminalController
Async/Await

Utilizado para comunicação com a PokeAPI e persistência local.

Tratamento de Erros

Uso de try/catch para evitar falhas na aplicação.

Persistência Local

Utilização de arquivo JSON local (pc_box.json).

Kanban

Link:

https://trello.com/invite/b/6a26d076f293f45015e979ed/ATTI67267e49d48dbad544729729008e722a12532902/pokedex-typescript-lite

Branches Utilizadas
main
develop
feat/pokedex
docs/readme
Melhorias Futuras
Menu interativo com readline
Pesquisa por tipo
Estatísticas avançadas
Ordenação do catálogo
API REST com Express
Banco de dados PostgreSQL