<h1 align="center">
  MovieTracker App
</h1>

<p align="center">Aplicação móvel para busca, visualização e gerenciamento de filmes favoritos usando a OMDb API. 🎬</p>

<p align="center">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-191A1E">
  <a href="https://www.linkedin.com/in/renansmoliveira/">
    <img alt="Follow me Linkedin" src="https://img.shields.io/badge/Me%20siga-Linkedin-191A1E">
  </a>
</p>

## Apresentação

Link para [apresentação](https://www.canva.com/design/DAGw7DM2_jE/XTYw9sUgFCCMwblB8FxLuA/view)

## Sobre o projeto

O **MovieTracker App** é uma aplicação móvel desenvolvida com React Native e Expo que permite aos usuários buscar filmes pela OMDb API, visualizar detalhes e gerenciar uma lista de favoritos localmente. O projeto foi criado para demonstrar integração com APIs externas e armazenamento local.

## Funcionalidades

- **Tela Inicial**: Permite pesquisar filmes pelo nome ou código IMDb.
- **Detalhes do Filme**: Exibe informações completas do filme, como pôster, sinopse, elenco, nota IMDb e mais.
- **Favoritar Filme**: Permite favoritar/desfavoritar filmes, salvando-os localmente.
- **Lista de Favoritos**: Exibe todos os filmes favoritados pelo usuário.
- **Acesso ao IMDb**: Botão para visualizar o filme diretamente no site do IMDb.

## Tecnologias e Ferramentas Utilizadas

### Mobile

- [TypeScript](https://www.typescriptlang.org/): Linguagem.
- [React Native](https://reactnative.dev/): Framework para desenvolvimento de aplicativos móveis.
- [Expo](https://expo.dev/): Ferramenta para desenvolvimento e construção de aplicativos React Native.
- [Expo Router](https://expo.github.io/router/docs/): Navegação entre telas.
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/): Armazenamento local dos favoritos.
- [Eslint](https://eslint.org/): Padronização de código.

### Outros

- [OMDb API](https://www.omdbapi.com/): API utilizada para buscar informações de filmes.

## Como Rodar o Projeto

1. **Clone o repositório:**

   ```bash
   git clone https://github.com/lmaoclost/MovieTracker
   ```

2. **Navegue até o diretório do projeto:**

   ```bash
   cd movietracker
   ```

3. **Instale as dependências:**

   ```bash
   npm install
   ```

4. **Configure sua chave da OMDb API:**

   - Crie um arquivo `.env` na raiz do projeto e adicione:
     ```
     OMDB_API_KEY=sua_chave_aqui
     ```

5. **Inicie o projeto com Expo:**

   ```bash
   expo start
   ```

6. **Siga as instruções exibidas no terminal para visualizar o aplicativo no seu dispositivo ou no emulador.**

## Licença

Esse projeto está sob a licença MIT. Veja o arquivo [LICENSE](https://github.com/seu-usuario/movietracker/blob/master/LICENSE) para mais detalhes.

---

Feito com :heartpulse: por [Renan Oliveira](https://github.com/lmaoclost)
