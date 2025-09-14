# Next.js + Shadcn UI + Zustand

Modern web uygulaması için Next.js, Shadcn UI ve Zustand state yönetimi ile oluşturulmuş starter template.

## 🚀 Özellikler

- **Next.js 15.5.3** - React framework
- **Shadcn UI** - Modern UI component library
- **Zustand** - Lightweight state management
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Dark/Light Mode** - Tema desteği
- **SSR Uyumlu** - Server-side rendering desteği
- **Responsive Design** - Mobil uyumlu tasarım

## 📦 Kurulum

```bash
# Repository'yi klonlayın
git clone https://github.com/echosym/next-shadcn-zustand.git

# Proje dizinine gidin
cd next-shadcn-zustand

# Bağımlılıkları yükleyin
pnpm install

# Development server'ı başlatın
pnpm dev
```

## 🏗️ Proje Yapısı

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Ana sayfa
│   └── globals.css        # Global stiller
├── components/            # React component'leri
│   ├── ui/               # Shadcn UI component'leri
│   ├── providers/        # Context provider'lar
│   ├── notification.tsx   # Bildirim sistemi
│   └── theme-toggle.tsx  # Tema değiştirici
├── hooks/                # Custom hook'lar
│   └── use-stores.ts     # Store hook'ları
├── lib/                  # Utility fonksiyonları
│   └── utils.ts          # Yardımcı fonksiyonlar
└── store/                # Zustand store'ları
    ├── index.ts          # Store exports
    ├── app-store.ts      # Uygulama state'i
    ├── theme-store.ts    # Tema state'i
    └── user-store.ts     # Kullanıcı state'i
```

## 🎨 State Yönetimi

### App Store
- Loading durumu
- Sidebar açık/kapalı
- Bildirim sistemi

### Theme Store
- Light/Dark/System tema desteği
- LocalStorage ile kalıcı tema tercihi
- Sistem tema değişikliklerini dinleme

### User Store
- Kullanıcı bilgileri
- Authentication durumu
- Kullanıcı güncelleme işlemleri

## 🔧 Kullanım

### Tema Değiştirme
```tsx
import { useTheme } from '@/hooks/use-stores';

function MyComponent() {
  const { theme, setTheme, toggleTheme } = useTheme();
  
  return (
    <button onClick={toggleTheme}>
      Tema: {theme}
    </button>
  );
}
```

### Bildirim Gönderme
```tsx
import { useAppNotifications } from '@/hooks/use-stores';

function MyComponent() {
  const { add } = useAppNotifications();
  
  const handleClick = () => {
    add({
      message: 'İşlem başarılı!',
      type: 'success'
    });
  };
  
  return <button onClick={handleClick}>Bildirim Gönder</button>;
}
```

### Kullanıcı Yönetimi
```tsx
import { useUser } from '@/hooks/use-stores';

function MyComponent() {
  const { user, setUser, logout } = useUser();
  
  if (user) {
    return (
      <div>
        <p>Hoş geldin, {user.name}!</p>
        <button onClick={logout}>Çıkış Yap</button>
      </div>
    );
  }
  
  return <button onClick={() => setUser(mockUser)}>Giriş Yap</button>;
}
```

## 🛠️ Geliştirme

```bash
# Linting
pnpm lint

# Formatting
pnpm format

# Build
pnpm build

# Start production server
pnpm start
```

## 📝 Lisans

MIT License - Detaylar için [LICENSE](LICENSE) dosyasına bakın.

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📞 İletişim

- GitHub: [@echosym](https://github.com/echosym)
- Repository: [next-shadcn-zustand](https://github.com/echosym/next-shadcn-zustand)