# Frontend Setup Guide

## Environment Variables

Create a `.env.local` file in the `Frontend` directory with the following content:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000

# Optional: Analytics
# NEXT_PUBLIC_ANALYTICS_ID=your_analytics_id
```

### Environment Variables Explanation

- `NEXT_PUBLIC_API_URL`: Backend API URL (default: http://localhost:8000)
  - For production: Set to your deployed backend URL
  - For development: Use http://localhost:8000

## Installation

```bash
# Install dependencies
npm install

# Or with pnpm
pnpm install
```

## Development

```bash
# Start development server
npm run dev

# Or with pnpm
pnpm dev
```

The app will be available at http://localhost:3000

## Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## Features Implemented

### ✅ Core Features
- Toast notifications (sonner)
- Error boundaries
- Offline detection
- Loading states
- Analytics (Vercel Analytics)

### ✅ Utilities
- Input sanitization
- File validation
- Rate limiting
- Keyboard shortcuts
- Chat history export/import

### ✅ API Integration
- Speech-to-text
- Text-to-speech
- Image diagnosis
- Crop classification
- Market prediction
- Translation

## Keyboard Shortcuts

- `Ctrl/Cmd + Enter`: Send message
- `Ctrl/Cmd + M`: Toggle microphone
- `Ctrl/Cmd + K`: Clear chat
- `/`: Focus input

## File Upload Limits

- **Images**: Max 10MB (JPEG, PNG, WebP)
- **Audio**: Max 5MB (WAV, WebM, MP3, OGG)

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions

## Troubleshooting

### Backend Connection Issues

If you see "Failed to connect to backend":

1. Ensure backend is running on http://localhost:8000
2. Check `.env.local` has correct `NEXT_PUBLIC_API_URL`
3. Check browser console for CORS errors

### Build Errors

If you encounter build errors:

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

### Toast Notifications Not Showing

Ensure `<Toaster />` is added to `app/layout.tsx`:

```tsx
import { Toaster } from "sonner"

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  )
}
```

## Performance Tips

1. **Image Optimization**: Use Next.js `<Image />` component
2. **Lazy Loading**: Use `dynamic()` for heavy components
3. **Code Splitting**: Automatic with Next.js
4. **Caching**: API responses are cached in memory

## Security

- Input sanitization enabled
- File upload validation
- Rate limiting on API calls
- XSS protection
- CORS configured on backend

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Manual Deployment

```bash
# Build
npm run build

# The output will be in .next folder
# Deploy .next folder to your hosting provider
```

## Support

For issues or questions, check:
- Backend logs: `backend/api_complete.py`
- Browser console: F12 → Console
- Network tab: F12 → Network

## License

MIT
