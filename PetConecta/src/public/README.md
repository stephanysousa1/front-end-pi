# PetConecta - Site de Adoção de Animais

Sistema completo de adoção de animais desenvolvido em HTML, CSS e JavaScript puro.

## 🚀 Como Usar

### Instalação
Não é necessária nenhuma instalação. Basta abrir os arquivos HTML em qualquer navegador moderno.

### Arquivos Principais
- `index.html` - Página inicial
- `pets.html` - Lista de pets disponíveis
- `favorites.html` - Pets favoritados
- `login.html` - Autenticação de usuários
- `donor-dashboard.html` - Painel do doador
- `styles.css` - Estilos CSS
- `script.js` - Lógica JavaScript

## 📋 Funcionalidades Implementadas

### UC001 - Favoritar Pet
- Adotantes autenticados podem favoritar/desfavoritar pets
- Favoritos são salvos no localStorage
- Página dedicada para visualizar pets favoritados

### UC003 - Realizar Login/Logout
- Sistema de autenticação com dois tipos de usuário:
  - **Adotante**: Pode favoritar e solicitar adoção de pets
  - **Doador**: Pode cadastrar pets para adoção
- Sessão persistida no localStorage
- Menu de usuário com opções contextuais

### UC004 - Visualizar Pet
- Modal detalhado com todas as informações do pet
- Imagens, descrição, estado de saúde, localização
- Botões de ação (adotar, favoritar, WhatsApp)

### UC005 - Filtrar Pet
- Filtros por espécie (Cachorro/Gato)
- Filtros por sexo (Macho/Fêmea)
- Filtros por localização
- Resultados em tempo real

### UC006 - Solicitar Adoção
- Botão para solicitar adoção (requer login como adotante)
- Integração com WhatsApp para contato direto
- Notificações de confirmação

### UC008 - Manter Doador
- Sistema de autenticação para doadores
- Perfil de usuário no header

### UC009 - Manter Pet
- Formulário completo para cadastro de pets
- Validação de campos obrigatórios
- Informações: nome, idade, espécie, sexo, raça, porte, localização

### UC010 - Adicionar Fotos do Pet
- Área de upload de fotos
- Suporte para múltiplas imagens

### UC011 - Descrever Pet
- Campo de texto para descrição detalhada
- Área para informações sobre temperamento e comportamento
- Campo para estado de saúde

## 🎨 Design

### Cores Principais
- **Azul** (#3b82f6): Cor primária - botões, links, ícones
- **Amarelo** (#fbbf24): Cor secundária - destaques, badges

### Responsividade
- ✅ Mobile (< 768px)
- ✅ Tablet (768px - 1024px)
- ✅ Desktop (> 1024px)

### Componentes
- Cards de pets com imagens
- Modais para detalhes
- Formulários validados
- Sistema de notificações (toast)
- Menu responsivo com hamburguer
- Dropdown de usuário

## 🔧 Tecnologias

- **HTML5**: Estrutura semântica
- **CSS3**: Estilização responsiva
- **JavaScript (ES6+)**: Lógica e interatividade
- **Font Awesome**: Ícones
- **LocalStorage**: Persistência de dados

## 📱 Páginas

### 1. Home (`index.html`)
- Hero section com call-to-action
- Estatísticas do sistema
- Como funciona
- Sobre e Contato

### 2. Pets (`pets.html`)
- Grid de pets disponíveis
- Filtros avançados
- Botão de favoritar
- Modal de detalhes

### 3. Favoritos (`favorites.html`)
- Lista de pets favoritados
- Acesso restrito a adotantes
- Ações rápidas

### 4. Login (`login.html`)
- Abas para Adotante/Doador
- Formulários de autenticação
- Redirecionamento após login

### 5. Dashboard Doador (`donor-dashboard.html`)
- Formulário de cadastro de pets
- Lista de pets cadastrados
- Dicas para doadores

## 💾 Armazenamento de Dados

Os dados são salvos no **localStorage** do navegador:

```javascript
// Usuário autenticado
localStorage.getItem('petconecta_user')

// Lista de favoritos
localStorage.getItem('petconecta_favorites')
```

## 🔐 Autenticação

O sistema usa autenticação mock (simulada). Para fazer login:

1. Acesse `login.html`
2. Escolha o tipo de usuário (Adotante ou Doador)
3. Preencha qualquer email e senha
4. O sistema criará uma sessão automaticamente

### Exemplo de Login:
- **Email**: usuario@exemplo.com
- **Senha**: qualquer senha

## 🌐 Navegação

```
index.html (Home)
├── pets.html (Pets Disponíveis)
├── favorites.html (Favoritos - requer login como adotante)
├── login.html (Login)
└── donor-dashboard.html (Painel Doador - requer login como doador)
```

## 📦 Estrutura de Pastas

```
public/
├── index.html
├── pets.html
├── favorites.html
├── login.html
├── donor-dashboard.html
├── styles.css
├── script.js
└── README.md
```

## 🚀 Deploy

Para hospedar o site:

1. **GitHub Pages**:
   - Faça upload da pasta `public` para um repositório
   - Ative GitHub Pages nas configurações
   - Acesse via: `seu-usuario.github.io/nome-repo`

2. **Netlify/Vercel**:
   - Arraste a pasta `public` para o painel
   - Deploy automático

3. **Servidor Web**:
   - Faça upload dos arquivos via FTP
   - Configure o servidor para servir `index.html` como padrão

## 🔄 Como Testar

1. Abra `index.html` no navegador
2. Navegue entre as páginas
3. Faça login como **Adotante**:
   - Visualize pets
   - Favorite pets
   - Solicite adoção
4. Faça login como **Doador**:
   - Cadastre novos pets
   - Gerencie pets cadastrados

## 📝 Notas

- Todos os dados de pets são mock (simulados)
- As imagens vêm do Unsplash
- O sistema não se conecta a um backend real
- Ideal para protótipos e demonstrações

## 🎯 Casos de Uso Implementados

✅ UC001 - Favoritar Pet  
✅ UC003 - Realizar Login/Logout  
✅ UC004 - Visualizar Pet  
✅ UC005 - Filtrar Pet  
✅ UC006 - Solicitar Adoção  
✅ UC008 - Manter Doador  
✅ UC009 - Manter Pet  
✅ UC010 - Adicionar Fotos do Pet  
✅ UC011 - Descrever Pet  

## 📧 Contato

Para dúvidas ou sugestões sobre o código:
- Email: contato@petconecta.com.br

---

**PetConecta** - Conectando corações a patinhas desde 2025 🐾❤️
