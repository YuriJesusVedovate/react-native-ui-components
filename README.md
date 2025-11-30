# 🧩 Component Library

Uma biblioteca de componentes React Native construída com Expo, servindo como portfólio pessoal e fonte de componentes reutilizáveis.

![Expo](https://img.shields.io/badge/Expo-SDK%2054-000020?style=for-the-badge&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.81-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Platform](https://img.shields.io/badge/Platform-iOS%20%7C%20Android%20%7C%20Web-lightgrey?style=for-the-badge)

---

## 📱 Demonstração

<!--
Adicione GIFs ou screenshots do app aqui:
![Demo](./assets/demo.gif)

Para gravar GIFs:
- iOS/Android: Use o gravador de tela do dispositivo
- Web: Use ferramentas como LICEcap ou ScreenToGif
-->

<p align="center">
  <i>Em breve: GIFs de demonstração dos componentes</i>
</p>

---

## 📋 Sobre o Projeto

Este projeto é uma **biblioteca de componentes UI** para React Native que funciona como:

- **Portfólio pessoal** - Demonstra habilidades em desenvolvimento mobile
- **App de documentação** - Previews interativos de cada componente
- **Fonte reutilizável** - Componentes prontos para usar em outros projetos

### ✨ Features

- 🌓 **Tema claro/escuro** com detecção automática do sistema
- 📱 **Multiplataforma** - Funciona em iOS, Android e Web
- 🎨 **Design System** completo com tokens de design
- 📖 **Documentação integrada** com exemplos de código
- ⚡ **Animações fluidas** com React Native Reanimated

---

## 🚀 Tecnologias Utilizadas

| Tecnologia | Descrição |
|------------|-----------|
| ![React Native](https://img.shields.io/badge/-React%20Native-61DAFB?style=flat-square&logo=react&logoColor=black) | Framework mobile multiplataforma |
| ![Expo](https://img.shields.io/badge/-Expo-000020?style=flat-square&logo=expo&logoColor=white) | Plataforma de desenvolvimento React Native |
| ![Expo Router](https://img.shields.io/badge/-Expo%20Router-000020?style=flat-square&logo=expo&logoColor=white) | Navegação baseada em arquivos |
| ![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) | Tipagem estática |
| ![Reanimated](https://img.shields.io/badge/-Reanimated-6B52AE?style=flat-square&logo=react&logoColor=white) | Animações performáticas |

---

## 🧱 Componentes Disponíveis

### UI Basics
| Componente | Descrição |
|------------|-----------|
| `Button` | Botão com variantes: primary, secondary, outline, ghost |
| `Card` | Container com sombra e bordas arredondadas |
| `Badge` | Tag colorida para status ou categorias |
| `Avatar` | Imagem circular com fallback para iniciais |
| `Divider` | Linha separadora horizontal |

### Forms
| Componente | Descrição |
|------------|-----------|
| `TextInput` | Campo de texto com label e estado de erro |
| `Switch` | Toggle para alternar entre on/off |

### Feedback
| Componente | Descrição |
|------------|-----------|
| `Spinner` | Indicador de loading animado |

---

## 🛠️ Começando

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- npm ou yarn
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (opcional, mas recomendado)

### Instalação

1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/component-library.git
cd component-library
```

2. Instale as dependências
```bash
npm install
```

3. Inicie o projeto
```bash
# Servidor de desenvolvimento (escolha a plataforma no terminal)
npm start

# Ou diretamente para uma plataforma:
npm run web      # Navegador
npm run android  # Android
npm run ios      # iOS (apenas macOS)
```

4. Para testar em dispositivo físico em outra rede:
```bash
npx expo start --tunnel
```

---

## 📁 Estrutura do Projeto

```
component-library/
├── app/                          # Telas (Expo Router)
│   ├── _layout.tsx               # Layout raiz com providers
│   ├── index.tsx                 # Home (lista de componentes)
│   └── component/
│       └── [slug].tsx            # Tela de detalhe do componente
├── src/
│   ├── components/ui/            # Componentes reutilizáveis
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── ...
│   ├── data/
│   │   └── components.ts         # Documentação dos componentes
│   └── theme/
│       ├── index.ts              # ThemeProvider e useTheme hook
│       ├── colors.ts             # Paletas light/dark
│       └── spacing.ts            # Tokens de design
└── assets/                       # Imagens e ícones
```

---

## 💻 Como Usar os Componentes

### Importação

```typescript
import { Button, Card, Badge } from '@/components/ui';
```

### Usando com o Tema

```typescript
import { useTheme } from '@/theme';

function MyComponent() {
  const { colors, spacing, isDark } = useTheme();

  return (
    <View style={{ backgroundColor: colors.background, padding: spacing.md }}>
      <Button onPress={() => console.log('Clicou!')}>
        Meu Botão
      </Button>
    </View>
  );
}
```

### Tokens Disponíveis

```typescript
// Cores (colors.xxx)
primary, secondary, background, surface, surfaceSecondary,
text, textSecondary, border, success, warning, error, info

// Espaçamento (spacing.xxx)
xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48

// Border Radius (borderRadius.xxx)
sm: 4, md: 8, lg: 12, xl: 16, full: 9999

// Font Size (fontSize.xxx)
xs: 12, sm: 14, md: 16, lg: 18, xl: 20, xxl: 24, xxxl: 32
```

---

## ➕ Como Adicionar Novos Componentes

1. Crie o componente em `src/components/ui/NomeDoComponente.tsx`
2. Exporte em `src/components/ui/index.ts`
3. Adicione a documentação em `src/data/components.ts`
4. Adicione o preview em `app/component/[slug].tsx`

Consulte a documentação acima para mais detalhes.

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](./LICENSE) para mais detalhes.

---

<p align="center">
  Feito com 💜 usando React Native e Expo
</p>
