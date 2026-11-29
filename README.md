# BellaData

Projeto desenvolvido para a disciplina **Mobile Applications** do curso de **MBA em Engenharia de Software** da **Impacta**.

- **Professor:** [Uedson Reis](https://github.com/uedsonreisimpacta)
- **Participantes:** [Jessica Arruda](https://github.com/jessicaarruda), [Bruno Salomão](https://github.com/brunosalomao34) e [Rafael Evangelista](https://github.com/EvangelistaR)

## Sobre o projeto

BellaData é um aplicativo móvel para gestão da equipe de uma clínica. Hoje ele cobre login e gerenciamento de usuários, com permissões por cargo.

### Funcionalidades

- **Login** com e-mail e senha.
- **Lista de usuários** com busca por nome ou e-mail e filtro por cargo (Todos, Administradores, Profissionais e Recepção).
- **Menu do usuário** (kebab menu em cada cartão) com Perfil, Editar e Excluir.
- **Menu da conta** (iniciais de quem está logado) com Perfil e Sair.
- **Criação de usuário** (botão "+") com primeiro nome, sobrenome, e-mail, senha e cargo.
- **Perfil do usuário** em modo leitura. A senha nunca é exibida.

### Cargos e permissões

| Ação | Administrador | Profissional | Recepção |
|---|---|---|---|
| Ver perfil de qualquer usuário | Sim | Sim | Sim |
| Criar usuário | Sim | Não | Não |
| Editar usuários | Todos | Apenas o próprio | Apenas o próprio |
| Alterar o cargo | Sim | Não | Não |
| Excluir usuários | Sim (exceto a si mesmo) | Não | Não |

Sempre deve existir ao menos um administrador.

### Usuários de demonstração

| Cargo | E-mail | Senha |
|---|---|---|
| Administrador | `jessica.bella-data@example.com` | `Password123@` |
| Profissional | `rafael.bella-data@example.com` | `Password123@` |
| Recepção | `bruno.bella-data@example.com` | `Password123@` |

> **Aviso:** os dados ficam no armazenamento local do aparelho (AsyncStorage) e as senhas são guardadas em texto puro. Isso serve apenas para fins didáticos e deve ser substituído por autenticação real em um backend.

## Tecnologias

- [Expo](https://expo.dev) SDK 58 e React Native
- [Expo Router](https://docs.expo.dev/router/introduction) (rotas baseadas em arquivos)
- TypeScript
- AsyncStorage e `react-native-svg`

## Como executar

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Inicie o app:

   ```bash
   npx expo start
   ```

   Na saída, escolha abrir no simulador iOS, no emulador Android, no Expo Go ou no navegador. Também é possível usar `npm run ios`, `npm run android` ou `npm run web`.

### Qualidade de código

```bash
npx expo lint        # lint
npx tsc --noEmit     # checagem de tipos
```

## Estrutura

```
src/
├── app/          # rotas (Expo Router): login, (tabs)/home, new-user, user/[id]
├── components/   # componentes de tela e ui/ (design system BellaData)
├── lib/          # persistência local de usuários e sessão
└── theme/        # tokens de design
```
