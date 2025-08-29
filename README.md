# Document Management System (DMS)

A modern, scalable React application built with TypeScript, Tailwind CSS, and industry best practices.

## 🚀 Tech Stack

- **React 18** - Latest React with concurrent features
- **TypeScript** - Type-safe development with strict settings
- **Tailwind CSS** - Utility-first CSS framework with custom design system
- **Vite** - Fast build tool with Hot Module Replacement
- **ESLint** - Code quality and consistency enforcement

## 🏗️ Architecture & Best Practices

### Code Organization

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Basic UI components (Button, Input, etc.)
│   ├── layout/         # Layout components
│   └── forms/          # Form-specific components
├── hooks/              # Custom React hooks
├── types/              # TypeScript type definitions
├── utils/              # Pure utility functions
├── services/           # API and external service integrations
├── assets/             # Static assets (images, icons)
└── styles/             # Global styles and Tailwind config
```

### Development Standards

#### Component Standards

- ✅ Arrow function components with default exports
- ✅ TypeScript interfaces extracted to `types/` folder
- ✅ Comprehensive JSDoc documentation
- ✅ Proper error handling and edge case coverage
- ✅ Accessibility compliance (ARIA labels, semantic HTML)
- ✅ Performance optimization (memoization, lazy loading)

#### Code Quality

- ✅ Strict TypeScript configuration
- ✅ ESLint with React-specific rules
- ✅ Consistent naming conventions
- ✅ Modular and reusable code structure
- ✅ Comprehensive error boundaries

#### Styling

- ✅ Tailwind CSS with custom design system
- ✅ Responsive design principles
- ✅ Dark mode support (theme structure ready)
- ✅ Consistent spacing and typography scale
- ✅ Accessible color contrasts

## 🎨 Design System

### Color Palette

- **Primary**: Blue tones for main actions and branding
- **Secondary**: Gray tones for text and subtle elements
- **Success**: Green tones for positive actions
- **Warning**: Yellow/Orange tones for cautions
- **Error**: Red tones for errors and dangerous actions

### Component Variants

- **Buttons**: primary, secondary, outline, ghost, danger
- **Sizes**: sm, md, lg for consistent scaling
- **States**: loading, disabled, error handling

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn package manager

### Installation

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start development server**

   ```bash
   npm run dev
   ```

3. **Build for production**

   ```bash
   npm run build
   ```

4. **Run linting**

   ```bash
   npm run lint
   npm run lint:fix  # Auto-fix issues
   ```

5. **Type checking**
   ```bash
   npm run type-check
   ```

### Available Scripts

| Script       | Description                       |
| ------------ | --------------------------------- |
| `dev`        | Start development server with HMR |
| `build`      | Build for production              |
| `preview`    | Preview production build locally  |
| `lint`       | Run ESLint checks                 |
| `lint:fix`   | Auto-fix ESLint issues            |
| `type-check` | Run TypeScript type checking      |

## 📁 Key Features

### Implemented Components

#### Button Component

- Multiple variants and sizes
- Loading states with spinner
- Full accessibility support
- TypeScript integration
- Ref forwarding for form libraries

#### Input Component

- Controlled and uncontrolled modes
- Error state handling
- Label association for accessibility
- Multiple input types support
- Validation message display

#### Custom Hooks

##### useLocalStorage

- React state synchronization with localStorage
- TypeScript generic support
- Error handling for storage operations
- SSR-safe implementation
- Cross-tab synchronization

### Utility Functions

- Date formatting with internationalization
- String manipulation (capitalize, truncate)
- Debouncing for performance optimization
- Email validation
- Currency formatting
- Safe JSON parsing
- Array grouping and range generation

## 🔧 Configuration

### Path Aliases

Configured path aliases for clean imports:

- `@/*` → `src/*`
- `@/components/*` → `src/components/*`
- `@/types/*` → `src/types/*`
- `@/utils/*` → `src/utils/*`
- `@/hooks/*` → `src/hooks/*`

### TypeScript Configuration

- Strict mode enabled
- Path mapping configured
- Modern ES2020 target
- React JSX transform
- Comprehensive linting rules

### Tailwind Configuration

- Custom color palette
- Extended spacing scale
- Custom animations and keyframes
- Component utility classes
- Print media styles

## 🚦 Development Workflow

### Code Style Guidelines

1. Use arrow functions for components
2. Extract types to dedicated files
3. Document complex logic with JSDoc
4. Handle edge cases explicitly
5. Implement proper error boundaries
6. Follow accessibility best practices
7. Optimize for performance and scalability

### Git Workflow

1. Create feature branches from `main`
2. Write descriptive commit messages
3. Run linting and type checking before commits
4. Ensure builds pass before merging

## 🔮 Future Enhancements

### Planned Features

- [ ] React Router for navigation
- [ ] State management (Zustand/Redux Toolkit)
- [ ] API integration with React Query
- [ ] Form handling with React Hook Form
- [ ] Testing setup (Vitest + Testing Library)
- [ ] Storybook for component documentation
- [ ] PWA capabilities
- [ ] Internationalization (i18n)
- [ ] Theme switching (dark/light mode)
- [ ] Advanced animations with Framer Motion

### Architecture Improvements

- [ ] Error boundary implementation
- [ ] Loading state management
- [ ] Offline support
- [ ] Performance monitoring
- [ ] Bundle optimization
- [ ] Code splitting strategies

## 📄 License

This project is private and proprietary.

---

**Built with ❤️ using modern React patterns and CTO-level best practices**
