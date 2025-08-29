# Document Management System (DMS)

A comprehensive, enterprise-grade Document Management System built with modern web technologies. The application provides secure document upload, organization, and search capabilities with OTP-based authentication.

## 🏢 Business Features

### Core Functionality

- **OTP-based Authentication**: Secure mobile number verification
- **Document Upload**: Support for multiple file formats with metadata
- **Advanced Search**: Filter documents by category, date, tags, and content
- **Tag Management**: Intelligent tagging with auto-suggestions
- **Responsive Design**: Optimized for desktop and mobile devices

### Document Management Capabilities

- **File Support**: PDF, DOC, DOCX, JPG, PNG, GIF, TXT (up to 10MB)
- **Metadata Management**: Major head, minor head, date, remarks, and tags
- **Search & Filter**: Comprehensive filtering with pagination
- **Secure Storage**: Enterprise-grade file security and access control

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

### Color Palette (Allsoft® Branding)

- **Primary**: Professional blue tones (#0284c7) matching [Allsoft®](https://allsoft.co/) corporate identity
- **Secondary**: Clean gray scale for text and subtle elements
- **Accent**: Gold/Yellow highlights (#eab308) for emphasis and calls-to-action
- **Success**: Green tones for positive actions and confirmations
- **Warning**: Amber tones for cautions and important notices
- **Error**: Red tones for errors and dangerous actions

### Component Variants

- **Buttons**: primary, secondary, outline, ghost, danger
- **Sizes**: sm, md, lg for consistent scaling
- **States**: loading, disabled, error handling

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn package manager

### Installation & Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd DMS
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5173`

4. **Build for production**

   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

### Code Quality Commands

- **Run linting**

  ```bash
  npm run lint          # Check for issues
  npm run lint:fix      # Auto-fix issues
  ```

- **Type checking**
  ```bash
  npm run type-check    # Verify TypeScript types
  ```

### Testing the Application

1. **Authentication Flow**

   - **Option A**: Enter a 10-digit Indian mobile number and receive OTP
   - **Option B**: Use Demo Mode for testing (bypass authentication)
     - Click "Show Demo Options" on the auth page
     - Click "Enter Demo Mode" to bypass OTP verification
     - Access dashboard with demo user (+91 9876543210)

2. **Document Upload**

   - Use drag-and-drop or file picker
   - Fill in required metadata (major head, minor head, date, remarks)
   - Add relevant tags for categorization
   - Submit to upload the document

3. **Document Search**
   - Use quick search for general content search
   - Apply advanced filters for specific criteria
   - Navigate through paginated results
   - View documents by clicking the "View" button

### Available Scripts

| Script       | Description                       |
| ------------ | --------------------------------- |
| `dev`        | Start development server with HMR |
| `build`      | Build for production              |
| `preview`    | Preview production build locally  |
| `lint`       | Run ESLint checks                 |
| `lint:fix`   | Auto-fix ESLint issues            |
| `type-check` | Run TypeScript type checking      |

## 🚀 Application Features

### Authentication System

- **OTP Generation**: Secure mobile number verification
- **Token Management**: JWT-based authentication with localStorage persistence
- **Session Management**: Automatic login/logout with token validation
- **Security**: Mobile number validation and rate limiting

### Document Management

- **File Upload**:
  - Drag-and-drop interface
  - Multiple file format support
  - File size validation (10MB limit)
  - Real-time upload progress
- **Metadata Management**:
  - Major/Minor head categorization
  - Document date tracking
  - Custom remarks and descriptions
  - Intelligent tag system

### Search & Discovery

- **Quick Search**: Full-text search across document content
- **Advanced Filters**: Filter by category, date range, tags, uploader
- **Pagination**: Efficient handling of large document sets
- **Sort Options**: Multiple sorting criteria for results

### User Interface

- **Responsive Design**: Mobile-first approach with desktop optimization
- **Accessibility**: WCAG 2.1 compliant with screen reader support
- **Performance**: Optimized rendering with lazy loading
- **Error Handling**: Comprehensive error boundaries and user feedback

### Technical Components

#### Core UI Components

- **Button**: Multiple variants (primary, secondary, outline, ghost, danger)
- **Input**: Enhanced input with validation and accessibility
- **TagInput**: Intelligent tag management with API suggestions
- **ErrorBoundary**: Application-level error handling

#### Custom Hooks

- **useLocalStorage**: Persistent state management with cross-tab sync
- **useAuth**: Authentication context management

#### Services

- **API Layer**: Type-safe HTTP client with error handling
- **Error Management**: Centralized error handling and user feedback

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

### API Integration

The application integrates with the following endpoints:

1. **Authentication**

   - `POST /generateOTP` - Generate OTP for mobile number
   - `POST /validateOTP` - Validate OTP and receive authentication token

2. **Document Management**
   - `POST /saveDocumentEntry` - Upload document with metadata
   - `POST /searchDocumentEntry` - Search documents with filters
   - `POST /documentTags` - Get tag suggestions

### Completed Features ✅

- ✅ OTP-based authentication flow with demo mode bypass
- ✅ JWT token management with persistence
- ✅ Document upload with drag-and-drop interface
- ✅ Advanced search with multiple filters and pagination
- ✅ Intelligent tag management with API suggestions
- ✅ Responsive UI design with Allsoft® corporate branding
- ✅ Comprehensive error boundary implementation
- ✅ TypeScript integration with strict typing
- ✅ WCAG 2.1 accessibility compliance
- ✅ Performance optimization with debouncing and memoization
- ✅ Demo mode for testing without OTP service
- ✅ Professional UI matching Allsoft® design standards

### Future Enhancements 🔮

- [ ] Document preview functionality
- [ ] Bulk operations (upload, delete, export)
- [ ] Advanced analytics dashboard
- [ ] Document versioning system
- [ ] User role management
- [ ] Audit trail and logging
- [ ] Dark theme support
- [ ] PWA capabilities with offline support
- [ ] Real-time notifications

## 📄 License

This project is private and proprietary.

---

**Built with ❤️ using modern React patterns and CTO-level best practices**
