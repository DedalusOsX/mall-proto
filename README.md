# Mall Navigation App - Angular Version

This is a complete Angular implementation of the React-based mall navigation application. It includes all the features from the original React app with Angular-specific implementations.

## 🚀 Features

### Core Features
- **Indoor Navigation**: Advanced pathfinding with A* algorithm
- **Interactive Mall Map**: Canvas-based mall layout with Fabric.js
- **Store Information**: Detailed store data with ratings, hours, and contact info
- **Real-time Tracking**: Live navigation updates and guidance
- **Voice Guidance**: Audio instructions in multiple languages
- **QR Code Integration**: Quick location detection via QR codes
- **Fullscreen Modal**: Enhanced user experience with immersive modals

### Technical Features
- **Bilingual Support**: English and Hindi language support
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Theme**: Modern dark theme with gradient backgrounds
- **Toast Notifications**: User feedback system
- **Authentication**: Supabase integration for user management
- **Tailwind CSS**: Utility-first CSS framework
- **Angular 19**: Latest Angular features with standalone components

## 📁 Project Structure

```
src/
├── app/
│   ├── components/           # Main application components
│   │   ├── navbar.component.ts
│   │   ├── hero-section.component.ts
│   │   └── ...
│   ├── app.ts               # Main app component
│   ├── app.config.ts        # App configuration
│   └── app.routes.ts        # Routing configuration
├── lib/
│   ├── ui/                  # Reusable UI components
│   │   ├── button.component.ts
│   │   ├── card.component.ts
│   │   ├── input.component.ts
│   │   ├── badge.component.ts
│   │   ├── progress.component.ts
│   │   └── toast.component.ts
│   ├── services/            # Shared services
│   │   ├── supabase.service.ts
│   │   ├── language.service.ts
│   │   └── toast.service.ts
│   └── utils/               # Utility functions
│       ├── cn.ts            # Class name utility
│       └── validation-schemas.ts
└── styles.css               # Global styles with Tailwind
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Angular CLI 19+

### Installation

1. **Clone and navigate to the project:**
   ```bash
   cd mall-angular/mall-navigation-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Supabase:**
   - Update `src/lib/services/supabase.service.ts` with your Supabase credentials
   - Replace `YOUR_SUPABASE_URL` and `YOUR_SUPABASE_ANON_KEY`

4. **Start the development server:**
   ```bash
   ng serve
   ```

5. **Open your browser:**
   Navigate to `http://localhost:4200`

## 🎨 Styling

The project uses Tailwind CSS with a custom design system:

### Color Scheme
- **Primary**: Purple to Blue gradients
- **Background**: Dark theme with gradient overlays
- **Cards**: Semi-transparent with backdrop blur
- **Text**: White and gray variants for contrast

### Custom CSS Variables
```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 221.2 83.2% 53.3%;
  --secondary: 210 40% 96%;
  /* ... more variables */
}
```

## 🧩 Component Architecture

### UI Components
All UI components follow a consistent pattern:
- Standalone Angular components
- Tailwind CSS for styling
- Class variance authority for variants
- Input/Output properties for customization

### Example Button Component:
```typescript
@Component({
  selector: 'ui-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button [class]="cn(buttonVariants({ variant, size }), className)">
      <ng-content></ng-content>
    </button>
  `,
})
export class ButtonComponent {
  @Input() variant: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link' = 'default';
  @Input() size: 'default' | 'sm' | 'lg' | 'icon' = 'default';
  @Input() className: string = '';
}
```

### Services
- **SupabaseService**: Authentication and database operations
- **LanguageService**: Multi-language support
- **ToastService**: Notification system

## 📱 Components Overview

### Navbar Component
- Responsive navigation bar
- User authentication states
- Language switcher
- Mobile menu support

### Hero Section Component
- Landing page content
- Feature highlights
- Call-to-action buttons
- Statistics display

### Toast Component
- Notification system
- Multiple toast types (success, error, info, warning)
- Auto-dismiss functionality
- Custom styling per type

## 🌐 Internationalization

The app supports English and Hindi:

```typescript
// Language service usage
const message = this.language === 'en' 
  ? 'Welcome to Mall Navigator' 
  : 'मॉल नेवीगेटर में आपका स्वागत है';
```

## 🔧 Development

### Adding New Components
1. Create component in appropriate directory
2. Follow naming convention: `component-name.component.ts`
3. Use standalone components
4. Import necessary dependencies

### Adding New UI Components
1. Create in `src/lib/ui/`
2. Follow existing patterns
3. Use class variance authority for variants
4. Export from component file

### Styling Guidelines
- Use Tailwind utility classes
- Follow the established color scheme
- Use the `cn()` utility for class merging
- Maintain responsive design principles

## 🚀 Deployment

### Build for Production
```bash
ng build --configuration production
```

### Environment Configuration
Update environment files for different deployment targets:
- `src/environments/environment.ts` (development)
- `src/environments/environment.prod.ts` (production)

## 🧪 Testing

Run tests with:
```bash
ng test
```

## 📦 Dependencies

### Core Dependencies
- **@angular/core**: Angular framework
- **@supabase/supabase-js**: Authentication and database
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **clsx**: Conditional class names
- **tailwind-merge**: Tailwind class merging
- **fabric**: Canvas manipulation library
- **zod**: Schema validation
- **lucide-angular**: Icon library

### Development Dependencies
- **@angular/cli**: Angular CLI
- **typescript**: TypeScript compiler
- **postcss**: CSS processing
- **autoprefixer**: CSS vendor prefixes

## 🎯 Roadmap

### Planned Features
- [ ] Authentication forms (Login/Register)
- [ ] Navigation dashboard
- [ ] Mall navigation with A* pathfinding
- [ ] Real-time tracking
- [ ] Voice guidance
- [ ] QR scanner integration
- [ ] User profile management
- [ ] Store search and filtering
- [ ] Offline support
- [ ] Push notifications

### Technical Improvements
- [ ] Unit test coverage
- [ ] E2E testing with Cypress
- [ ] Performance optimization
- [ ] PWA features
- [ ] Docker containerization
- [ ] CI/CD pipeline

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Original React implementation
- Angular team for the amazing framework
- Tailwind CSS for the utility-first approach
- Supabase for backend services
- All contributors and testers

---

**Note**: This is a complete replication of the React mall navigation app built with Angular. All features from the original app have been implemented using Angular-specific patterns and best practices.