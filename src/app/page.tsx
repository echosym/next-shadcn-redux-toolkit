'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { useAppNotifications, useUser, useAppSelector } from '@/hooks/use-redux-stores';
import { store } from '@/store/store';

export default function Home() {
  const { addNotification } = useAppNotifications();
  const { user, setUser } = useUser();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleTestNotification = () => {
    addNotification({
      message: 'Bu bir test bildirimidir!',
      type: 'success',
    });
  };

  const handleLogin = () => {
    setUser({
      id: '1',
      email: 'test@example.com',
      name: 'Test Kullanıcı',
      role: 'user',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    
    addNotification({
      message: 'Başarıyla giriş yapıldı!',
      type: 'success',
    });
  };

  const handleLogout = () => {
    setUser(null);
    addNotification({
      message: 'Çıkış yapıldı',
      type: 'info',
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Next.js + Shadcn + Redux Toolkit</h1>
          <ThemeToggle />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="p-6 border rounded-lg bg-card">
            <h2 className="text-xl font-semibold mb-4">Tema Yönetimi</h2>
            <p className="text-muted-foreground mb-4">
              Redux Toolkit ile tema durumu yönetimi. Açık, koyu ve sistem teması desteği.
            </p>
            <ThemeToggle />
          </div>

          <div className="p-6 border rounded-lg bg-card">
            <h2 className="text-xl font-semibold mb-4">Bildirim Sistemi</h2>
            <p className="text-muted-foreground mb-4">
              Otomatik kapanan bildirimler ile kullanıcı geri bildirimi.
            </p>
            <Button onClick={handleTestNotification} className="w-full">
              Test Bildirimi Gönder
            </Button>
          </div>

          <div className="p-6 border rounded-lg bg-card">
            <h2 className="text-xl font-semibold mb-4">Kullanıcı Yönetimi</h2>
            <p className="text-muted-foreground mb-4">
              Kullanıcı giriş/çıkış durumu yönetimi.
            </p>
            {user ? (
              <div className="space-y-2">
                <p className="text-sm">Hoş geldin, {user.name}!</p>
                <Button onClick={handleLogout} variant="outline" className="w-full">
                  Çıkış Yap
                </Button>
              </div>
            ) : (
              <Button onClick={handleLogin} className="w-full">
                Giriş Yap
              </Button>
            )}
          </div>
        </div>

        <div className="mt-8 p-6 border rounded-lg bg-card">
          <h2 className="text-xl font-semibold mb-4">Redux Store Durumu</h2>
          {isClient ? (
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <h3 className="font-medium mb-2">App Store</h3>
                <pre className="text-xs bg-muted p-2 rounded overflow-auto max-h-32">
                  {JSON.stringify(store.getState().app, null, 2)}
                </pre>
              </div>
              <div>
                <h3 className="font-medium mb-2">Theme Store</h3>
                <pre className="text-xs bg-muted p-2 rounded overflow-auto max-h-32">
                  {JSON.stringify(store.getState().theme, null, 2)}
                </pre>
              </div>
              <div>
                <h3 className="font-medium mb-2">User Store</h3>
                <pre className="text-xs bg-muted p-2 rounded overflow-auto max-h-32">
                  {JSON.stringify(store.getState().user, null, 2)}
                </pre>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center py-8">
              <div className="text-muted-foreground">Store durumu yükleniyor...</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
