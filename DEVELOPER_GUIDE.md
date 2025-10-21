# Developer Guide - LeadInspire Multi-Institute System

Complete technical guide for developers working with the LeadInspire codebase.

## 🏗️ Architecture Overview

### System Design

```
┌─────────────────────────────────────────────────────────┐
│                    Institute Config                      │
│              (JSON files in institutes/)                 │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│              Generate Script                             │
│        (scripts/generate-institute.js)                   │
│  • Validates config                                      │
│  • Generates .env file                                   │
│  • Copies logo                                           │
│  • Builds application                                    │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│              Vite Build Process                          │
│  • Reads .env variables                                  │
│  • Bundles React app                                     │
│  • Optimizes assets                                      │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│           Institute-Specific Build                       │
│         (builds/institute-name/)                         │
│  • index.html                                            │
│  • assets/ (JS, CSS, images)                            │
│  • logo.png                                              │
└─────────────────────────────────────────────────────────┘
```

### Data Flow

```
Google Sheets API
       │
       ▼
googleSheetsService.ts
       │
       ├─► fetchGoogleSheetsData()
       │   • Fetches student list (Name, Total)
       │   • Calculates ranks
       │   • Returns Student[]
       │
       └─► fetchStudentChapterDetails()
           • Fetches chapter-wise marks
           • Returns StudentChapterDetails
       │
       ▼
useGoogleSheets Hook
       │
       ├─► Manages loading state
       ├─► Handles errors
       └─► Provides refresh function
       │
       ▼
Index Page Component
       │
       ├─► LeaderboardHeader (search, export, class toggle)
       └─► LeaderboardTable (student list, details modal)
```

## 📁 Project Structure

```
leadinspire/
├── src/
│   ├── components/
│   │   ├── LeaderboardHeader.tsx    # Header with controls
│   │   ├── LeaderboardTable.tsx     # Student list + modal
│   │   └── ui/                      # shadcn/ui components
│   │
│   ├── config/
│   │   └── instituteConfig.ts       # Config loader
│   │
│   ├── services/
│   │   └── googleSheetsService.ts   # Google Sheets API
│   │
│   ├── hooks/
│   │   ├── useGoogleSheets.ts       # Data fetching hook
│   │   └── use-toast.ts             # Toast notifications
│   │
│   ├── pages/
│   │   ├── Index.tsx                # Main page
│   │   └── NotFound.tsx             # 404 page
│   │
│   └── lib/
│       └── utils.ts                 # Utility functions
│
├── scripts/
│   ├── generate-institute.js        # Single institute generator
│   └── generate-all-institutes.js   # Batch generator
│
├── institutes/
│   ├── _template.json               # Config template
│   └── example-academy.json         # Example config
│
├── logos/                            # Institute logos
├── builds/                           # Generated builds
└── public/                           # Static assets
```

## 🔧 Key Components

### 1. Institute Configuration System

**File:** `src/config/instituteConfig.ts`

```typescript
export interface InstituteConfig {
  instituteName: string;
  instituteTagline: string;
  logo: { path: string; alt: string; width: number; height: number };
  branding: { primaryColor: string; accentColor: string; backgroundColor: string };
  googleSheets: { apiKey: string; plusOneSheetId: string; plusTwoSheetId: string; ... };
  features: { showPlusOne: boolean; showPlusTwo: boolean; ... };
  contact: { email: string; phone: string; website: string };
}
```

**Loading Priority:**
1. Window injected config (for runtime config)
2. Environment variables (from .env)
3. Defaults (fallback values)

### 2. Google Sheets Service

**File:** `src/services/googleSheetsService.ts`

**Key Functions:**

```typescript
// Fetch student list with ranks
fetchGoogleSheetsData(classType: 'plus-one' | 'plus-two'): Promise<Student[]>

// Fetch chapter-wise details for a student
fetchStudentChapterDetails(classType, studentName): Promise<StudentChapterDetails | null>

// Validate configuration
validateGoogleSheetsConfig(): { isValid: boolean; errors: string[] }
```

**API Calls:**
- Uses Google Sheets API v4
- Endpoint: `https://sheets.googleapis.com/v4/spreadsheets/{sheetId}/values/{range}`
- Authentication: API key in query parameter

### 3. Data Fetching Hook

**File:** `src/hooks/useGoogleSheets.ts`

```typescript
useGoogleSheets(classType: 'plus-one' | 'plus-two'): {
  students: Student[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  isConfigured: boolean;
}
```

**Features:**
- Auto-fetches on mount and class change
- Handles loading and error states
- Provides manual refresh function
- Shows toast notifications

### 4. Build Generator

**File:** `scripts/generate-institute.js`

**Process:**
1. Read and parse JSON config
2. Validate required fields
3. Generate .env file with all variables
4. Copy logo from source to public/
5. Run `npm run build`
6. Copy dist/ to builds/institute-name/

**Usage:**
```bash
node scripts/generate-institute.js institutes/abc-academy.json
```

## 🎨 Styling System

### Tailwind Configuration

**File:** `tailwind.config.ts`

**Custom Animations:**
- `slide-up`: Entry animation for cards
- `fade-in`: Fade in effect
- `scale-in`: Scale in effect
- `glow-pulse`: Glow effect for top ranks

**Color System:**
- Uses CSS variables for theming
- Dark mode by default
- Glassmorphism effects with backdrop-blur

### Component Styling

**Rank-based Styling:**
```typescript
getRankStyles(rank: number) {
  switch (rank) {
    case 1: return 'bg-gray-800/80 border-yellow-400/50 shadow-lg';
    case 2: return 'bg-gray-800/60 border-gray-400/50 shadow-md';
    case 3: return 'bg-gray-800/60 border-amber-600/50 shadow-md';
    default: return 'bg-gray-800/40 border-gray-600/30';
  }
}
```

## 🔌 API Integration

### Google Sheets Structure

**Required Columns:**
- Column A: Student Name (string)
- Column B: Total Score (number)

**Optional Columns (for chapter details):**
- Column C-Z: Chapter scores (numbers)
- Row 1: Chapter headers

**Example:**
```
A              B       C    D    E
Name           Total   Ch1  Ch2  Ch3
John Doe       450     85   90   88
Jane Smith     445     88   87   89
```

### API Configuration

**Environment Variables:**
```env
VITE_GOOGLE_SHEETS_API_KEY=your_api_key
VITE_GOOGLE_SHEET_PLUS_ONE_ID=sheet_id
VITE_GOOGLE_SHEET_PLUS_TWO_ID=sheet_id
VITE_GOOGLE_SHEET_PLUS_ONE_RANGE=E6!A2:B59
VITE_GOOGLE_SHEET_PLUS_TWO_RANGE=E6!A2:B74
```

**Range Format:**
- `SheetName!StartCell:EndCell`
- Example: `E6!A2:B59` means Sheet "E6", cells A2 to B59
- Default: `E6!A2:B59` for Plus One, `E6!A2:B74` for Plus Two

## 🧪 Testing

### Manual Testing Checklist

**Before Generating Build:**
- [ ] Config JSON is valid (use jsonlint.com)
- [ ] All required fields are present
- [ ] Logo file exists at specified path
- [ ] Google Sheets API key is valid
- [ ] Sheet IDs are correct
- [ ] Sheets are publicly readable

**After Generating Build:**
- [ ] Build completes without errors
- [ ] Logo appears in header
- [ ] Institute name displays correctly
- [ ] Data loads from Google Sheets
- [ ] Search functionality works
- [ ] Export to CSV works
- [ ] Chapter details modal works
- [ ] Responsive on mobile
- [ ] No console errors

### Testing with Mock Data

For development without Google Sheets:

1. Comment out API calls in `useGoogleSheets.ts`
2. Return mock data:
```typescript
const mockStudents: Student[] = [
  { id: '1', name: 'John Doe', totalScore: 450, rank: 1 },
  { id: '2', name: 'Jane Smith', totalScore: 445, rank: 2 },
  // ...
];
```

## 🚀 Build Process

### Development Build

```bash
npm run dev
```
- Starts Vite dev server
- Hot module replacement
- Source maps enabled
- Fast refresh

### Production Build

```bash
npm run build
```
- Minifies code
- Optimizes assets
- Generates source maps
- Output to `dist/`

### Institute-Specific Build

```bash
npm run generate institutes/abc-academy.json
```
- Runs full build process
- Includes config generation
- Copies assets
- Output to `builds/abc-academy/`

## 🔍 Debugging

### Common Issues

**1. "Cannot find module" errors**
- Run `npm install`
- Check import paths use `@/` alias
- Verify tsconfig paths are correct

**2. Google Sheets not loading**
- Check browser console for API errors
- Verify API key in .env
- Test sheet URL in browser
- Check CORS (normal in dev, works in prod)

**3. Logo not showing**
- Verify logo path in config
- Check file exists in logos/
- Inspect Network tab for 404s
- Ensure logo is copied to public/

**4. Build fails**
- Check Node.js version (v16+)
- Clear node_modules and reinstall
- Check for TypeScript errors
- Verify all imports are correct

### Debug Mode

Enable verbose logging:

```typescript
// In googleSheetsService.ts
console.log('Fetching from:', url);
console.log('Response:', data);
```

## 📦 Adding New Features

### Adding a New Configuration Option

1. **Update interface** in `src/config/instituteConfig.ts`:
```typescript
export interface InstituteConfig {
  // ... existing fields
  newFeature: {
    enabled: boolean;
    value: string;
  };
}
```

2. **Update loader** in same file:
```typescript
newFeature: {
  enabled: import.meta.env.VITE_NEW_FEATURE_ENABLED !== 'false',
  value: import.meta.env.VITE_NEW_FEATURE_VALUE || 'default',
}
```

3. **Update generator** in `scripts/generate-institute.js`:
```javascript
VITE_NEW_FEATURE_ENABLED="${config.newFeature?.enabled !== false}"
VITE_NEW_FEATURE_VALUE="${config.newFeature?.value || 'default'}"
```

4. **Update template** in `institutes/_template.json`:
```json
{
  "newFeature": {
    "enabled": true,
    "value": "default"
  }
}
```

### Adding a New Component

1. Create component in `src/components/`
2. Import and use in pages
3. Add to exports if reusable
4. Document props with TypeScript interfaces

## 🔐 Security Best Practices

### API Keys

- ✅ Store in .env files (not committed)
- ✅ Use environment variables
- ✅ Restrict API keys to specific APIs
- ✅ Rotate keys periodically
- ❌ Never hardcode in source
- ❌ Never commit to public repos

### Google Sheets

- ✅ Use read-only access
- ✅ Make sheets publicly readable (view only)
- ✅ Don't store sensitive data
- ❌ Don't use write permissions
- ❌ Don't expose personal information

## 📚 Resources

### Documentation
- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Google Sheets API](https://developers.google.com/sheets/api)

### Tools
- [TypeScript Playground](https://www.typescriptlang.org/play)
- [JSON Lint](https://jsonlint.com)
- [Can I Use](https://caniuse.com)
- [Bundle Analyzer](https://www.npmjs.com/package/vite-plugin-bundle-analyzer)

## 🤝 Contributing

### Code Style

- Use TypeScript for type safety
- Follow existing naming conventions
- Add comments for complex logic
- Keep components small and focused
- Use functional components with hooks

### Git Workflow

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Commit with clear messages
5. Create pull request

### Commit Messages

Format: `type: description`

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code restructuring
- `test`: Tests
- `chore`: Maintenance

Example: `feat: add custom color scheme support`

---

**Questions?** Check other documentation files or open an issue.
