

"use client"

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { SlidersHorizontal, Moon, Sun, ChevronDown, LogOut, User, Check, Store } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from './ui/dropdown-menu';
import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { LoginForm } from './LoginForm';

export function StatusBar() {
  const router = useRouter();
  const { isLoggedIn, logout, user, personalUser, businessUser, activeProfile, switchProfile } = useAuth();
  const [isClient, setIsClient] = useState(false);
  const [isLoginOverlayOpen, setIsLoginOverlayOpen] = useState(false);

  useEffect(() => {
    setIsClient(true)
  }, []);

  const handleFullLogout = (e: React.MouseEvent) => {
      e.stopPropagation();
      logout();
  };

  const handleLogout = (e: React.MouseEvent, profileType: 'personal' | 'business') => {
    e.stopPropagation();
    logout(profileType);
  }
  
  const handleSwitchProfile = (e: React.MouseEvent, profileType: 'personal' | 'business') => {
      e.preventDefault();
      if ((profileType === 'personal' && !personalUser) || (profileType === 'business' && !businessUser)) {
          setIsLoginOverlayOpen(true);
          return;
      }
      switchProfile(profileType);
      if (profileType === 'business' && businessUser?.businessSlug) {
          router.push(`/${businessUser.businessSlug}`);
      } else {
          router.push('/profile');
      }
  };

  return (
    <>
    <div className="hidden md:block bg-gray-800 text-white border-b border-gray-700">
        <div className="w-full px-4 flex h-10 items-center">
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-white hover:bg-white/10 hover:text-white">
                    <SlidersHorizontal className="h-4 w-4"/>
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-white hover:bg-white/10 hover:text-white">
                    <Moon className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-white hover:bg-white/10 hover:text-white">
                    <Sun className="h-4 w-4" />
                </Button>
            </div>

            <div className="ml-auto flex items-center gap-4 text-sm">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 gap-1 text-white hover:bg-white/10 hover:text-white">
                            English <ChevronDown className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem>English</DropdownMenuItem>
                        <DropdownMenuItem>Español</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 gap-1 text-white hover:bg-white/10 hover:text-white">
                            CAD Dollar <ChevronDown className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem>CAD</DropdownMenuItem>
                        <DropdownMenuItem>USD</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 gap-1 text-white hover:bg-white/10 hover:text-white">
                            Location <ChevronDown className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem>Global</DropdownMenuItem>
                        <DropdownMenuItem>Local</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                <Separator orientation="vertical" className="h-5 bg-gray-600" />
                
                {isClient && isLoggedIn ? (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="gap-2 text-sm h-10 px-3 flex items-center hover:bg-white/10 text-white hover:text-white">
                            <Avatar className="h-8 w-8">
                            <AvatarImage src={activeProfile === 'business' ? "https://placehold.co/40x40.png" : "https://i.pravatar.cc/40?u=grace"} alt={user?.userType} />
                            <AvatarFallback>{activeProfile === 'business' ? businessUser?.businessSlug?.charAt(0).toUpperCase() : personalUser?.userType?.charAt(0).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <div className="text-left">
                                <div className="font-semibold">{activeProfile === 'business' ? businessUser?.businessSlug : 'Gracie Francis'}</div>
                            </div>
                            <ChevronDown className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-64">
                         {personalUser ? (
                            <DropdownMenuItem onClick={(e) => handleSwitchProfile(e, 'personal')} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Avatar className="h-8 w-8">
                                        <AvatarImage src="https://i.pravatar.cc/40?u=grace" alt="Personal" />
                                        <AvatarFallback>GF</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <div className="font-semibold">Gracie Francis</div>
                                        <div className="text-xs text-muted-foreground">Personal</div>
                                    </div>
                                    {activeProfile === 'personal' && <Check className="ml-auto h-4 w-4" />}
                                </div>
                                 <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={(e) => handleLogout(e, 'personal')}><LogOut className="h-4 w-4" /></Button>
                            </DropdownMenuItem>
                        ) : (
                             <DropdownMenuItem onSelect={(e) => handleSwitchProfile(e, 'personal')}>
                                <div className="flex items-center gap-2">
                                    <User className="h-5 w-5" />
                                    <span>Switch to Personal</span>
                                </div>
                            </DropdownMenuItem>
                        )}
                        {businessUser ? (
                            <DropdownMenuItem onClick={(e) => handleSwitchProfile(e, 'business')} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                     <Avatar className="h-8 w-8">
                                        <AvatarImage src="https://placehold.co/40x40.png" alt="Business" />
                                        <AvatarFallback>C</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <div className="font-semibold">{businessUser.businessSlug}</div>
                                        <div className="text-xs text-muted-foreground">Business</div>
                                    </div>
                                     {activeProfile === 'business' && <Check className="ml-auto h-4 w-4" />}
                                </div>
                                <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={(e) => handleLogout(e, 'business')}><LogOut className="h-4 w-4" /></Button>
                            </DropdownMenuItem>
                        ) : (
                             <DropdownMenuItem onSelect={(e) => handleSwitchProfile(e, 'business')}>
                                <div className="flex items-center gap-2">
                                    <Store className="h-5 w-5" />
                                    <span>Switch to Business</span>
                                </div>
                            </DropdownMenuItem>
                        )}
                        {(personalUser && businessUser) && (
                            <>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={handleFullLogout} className="text-destructive">
                                    <LogOut className="mr-2 h-4 w-4"/>
                                    <span>Logout All</span>
                                </DropdownMenuItem>
                            </>
                        )}
                    </DropdownMenuContent>
                </DropdownMenu>
                ) : (
                    <Button variant="ghost" asChild className="h-8 hover:bg-white/10 text-white hover:text-white">
                        <Link href="/login" className="text-sm font-medium flex items-center gap-2">
                            <User className="h-5 w-5" />
                            <div>
                                <div>Login</div>
                                <div className='text-gray-400'>Register</div>
                            </div>
                        </Link>
                    </Button>
                )}
            </div>
        </div>
    </div>
    <Dialog open={isLoginOverlayOpen} onOpenChange={setIsLoginOverlayOpen}>
        <DialogContent className="sm:max-w-sm p-0 border-0 bg-transparent shadow-none">
            <DialogHeader className="sr-only">
                <DialogTitle>Login</DialogTitle>
                <DialogDescription>Enter your credentials to access your account.</DialogDescription>
            </DialogHeader>
            <LoginForm onLoginSuccess={() => setIsLoginOverlayOpen(false)}/>
        </DialogContent>
    </Dialog>
    </>
  )
}
