# Estrutura do PetConecta

## Arquitetura da Aplicação

O PetConecta é construído com React + TypeScript e utiliza React Router para navegação entre páginas.

### Estrutura de Páginas (Rotas)

```html
<!-- Estrutura HTML Semântica das Páginas -->

<!-- 1. Página Inicial (/) -->
<main>
  <section class="hero">...</section>
  <section class="stats">...</section>
  <section class="como-funciona">...</section>
  <section class="call-to-action">...</section>
  <section id="sobre">...</section>
  <section id="contato">...</section>
</main>

<!-- 2. Página de Pets (/pets) -->
<main>
  <section class="page-header">...</section>
  <section class="pets-list">
    <div class="filters">...</div>
    <div class="grid pet-cards">...</div>
  </section>
</main>

<!-- 3. Página de Favoritos (/favorites) -->
<main>
  <section class="page-header">...</section>
  <section class="favorites-list">...</section>
</main>

<!-- 4. Página de Login (/login) -->
<main class="login-page">
  <form class="adopter-login">...</form>
  <form class="donor-login">...</form>
</main>

<!-- 5. Painel do Doador (/donor-dashboard) -->
<main>
  <section class="page-header">...</section>
  <section class="dashboard">
    <form class="pet-registration">...</form>
    <aside class="sidebar">...</aside>
  </section>
</main>
```

### Componentes React

**Páginas:**
- `HomePage.tsx` - Landing page com hero, estatísticas e informações
- `PetsPage.tsx` - Lista de pets com filtros (UC004, UC005)
- `FavoritesPage.tsx` - Lista de pets favoritados (UC001)
- `LoginPage.tsx` - Autenticação de usuários (UC003)
- `DonorDashboard.tsx` - Painel para doadores cadastrarem pets (UC008, UC009, UC010, UC011)

**Componentes Compartilhados:**
- `Header.tsx` - Cabeçalho com navegação e menu de usuário
- `Footer.tsx` - Rodapé do site
- `Hero.tsx` - Seção hero da página inicial
- `Stats.tsx` - Estatísticas do sistema
- `PetCard.tsx` - Card individual de pet
- `PetDetailsDialog.tsx` - Modal com detalhes do pet (UC004, UC006)
- `PetFilters.tsx` - Filtros de busca (UC005)
- `LoginDialog.tsx` - Modal de login

**Contextos (State Management):**
- `AuthContext.tsx` - Gerenciamento de autenticação (UC003)
- `FavoritesContext.tsx` - Gerenciamento de favoritos (UC001)

### Casos de Uso Implementados

✅ **UC001** - Favoritar Pet
- Contexto: `FavoritesContext.tsx`
- Componentes: `PetCard.tsx`, `FavoritesPage.tsx`

✅ **UC003** - Realizar Login/Logout
- Contexto: `AuthContext.tsx`
- Página: `LoginPage.tsx`
- Componente: `Header.tsx` (logout)

✅ **UC004** - Visualizar Pet
- Componente: `PetDetailsDialog.tsx`
- Página: `PetsPage.tsx`

✅ **UC005** - Filtrar Pet
- Componente: `PetFilters.tsx`
- Página: `PetsPage.tsx`

✅ **UC006** - Solicitar Adoção
- Componente: `PetDetailsDialog.tsx`

✅ **UC008** - Manter Doador
- Contexto: `AuthContext.tsx`

✅ **UC009** - Manter Pet
- Página: `DonorDashboard.tsx`

✅ **UC010** - Adicionar Fotos do Pet
- Página: `DonorDashboard.tsx`

✅ **UC011** - Descrever Pet
- Página: `DonorDashboard.tsx`

### Navegação

```
/ (Home)
├── /pets (Lista de Pets)
├── /favorites (Favoritos - requer login como adotante)
├── /login (Login)
└── /donor-dashboard (Painel do Doador - requer login como doador)
```

### Elementos HTML Semânticos Utilizados

- `<header>` - Cabeçalho do site
- `<nav>` - Navegação principal
- `<main>` - Conteúdo principal da página
- `<section>` - Seções temáticas de conteúdo
- `<article>` - Conteúdo independente (cards de pets)
- `<form>` - Formulários de login e cadastro
- `<footer>` - Rodapé do site

### Responsividade

Todas as páginas são responsivas e adaptam-se a diferentes tamanhos de tela:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px
