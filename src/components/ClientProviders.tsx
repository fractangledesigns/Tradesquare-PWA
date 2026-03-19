

"use client"

import { AppHeader } from '@/components/AppHeader';
import { Toaster } from "@/components/ui/toaster"
import { ChatWidget } from '@/components/ChatWidget';
import { AuthProvider, useAuth } from '@/hooks/use-auth';
import { FloatingControls } from '@/components/FloatingControls';
import { AppHeaderProvider } from '@/hooks/use-app-header';
import { EditModeProvider } from '@/hooks/use-edit-mode';
import { usePathname, useParams } from 'next/navigation';
import { ChatWidgetProvider } from '@/hooks/use-chat-widget';
import { StatusBar } from './StatusBar';
import { SearchProvider } from '@/hooks/use-search';

function AppContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const params = useParams();
  const { user, isLoggedIn } = useAuth();

  const businessName = params?.businessName as string;
  
  const isDashboardPage = pathname.startsWith('/dashboard');
  const isVendorSubPage = !!businessName && (pathname.includes('/products/new') || pathname.includes('/services/new') || pathname.includes('/coupons/new') || pathname.includes('/posts/new'));
  const isMyBusinessPage = isLoggedIn && user?.userType === 'business' && user.businessSlug === businessName;
  const isSettingsPage = pathname.startsWith('/profile/settings') || (isDashboardPage && pathname.includes('/settings/'));
  const isProductPage = pathname.startsWith('/products/');

  const shouldShowHeader = !isDashboardPage && !isVendorSubPage && !isProductPage;
  const shouldShowChat = !isMyBusinessPage && !isDashboardPage && !isVendorSubPage && !isSettingsPage;

  let chatWidgetVariant: 'ai' | 'customer' = 'customer';
  if (isLoggedIn && user?.userType === 'business' && !isMyBusinessPage) {
      chatWidgetVariant = 'ai';
  } else if (isMyBusinessPage) {
      chatWidgetVariant = 'ai';
  }

  if (isDashboardPage) {
    return (
        <div className="flex min-h-screen w-full bg-gray-50">
            {children}
            <FloatingControls />
            <Toaster />
        </div>
    )
  }
  
  return (
      <div className="flex flex-col min-h-screen">
          {shouldShowHeader && <AppHeader />}
          <div className="flex-1 pb-20 md:pb-0">
              {children}
          </div>
          <div className="absolute inset-0 pointer-events-none z-40">
            {!isVendorSubPage && <FloatingControls businessName={businessName} />}
            {shouldShowChat && <ChatWidget variant={chatWidgetVariant} businessName={businessName} />}
          </div>
          <Toaster />
      </div>
  );
}


export function ClientProviders({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isVendorRegPage = pathname === '/register/vendor';
  const isOverlayPage = /^\/[^/]+\/(products|services|coupons|posts)\/new/.test(pathname);

  if (isVendorRegPage || isOverlayPage) {
    return (
         <AuthProvider>
            <AppHeaderProvider>
                <EditModeProvider>
                    <ChatWidgetProvider>
                        <SearchProvider>
                            {children}
                            <Toaster />
                        </SearchProvider>
                    </ChatWidgetProvider>
                </EditModeProvider>
            </AppHeaderProvider>
        </AuthProvider>
    )
  }

  return (
    <AuthProvider>
      <AppHeaderProvider>
        <EditModeProvider>
            <ChatWidgetProvider>
                <SearchProvider>
                    <StatusBar />
                    <AppContent>
                        {children}
                    </AppContent>
                </SearchProvider>
            </ChatWidgetProvider>
        </EditModeProvider>
      </AppHeaderProvider>
    </AuthProvider>
  );
}
