
"use client"

import { useState, useEffect, useRef } from "react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { MessageSquare, Send, ImagePlus, Smile, ArrowLeft, Trash2, Bot, Paperclip, MoreVertical, X } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Textarea } from "./ui/textarea"
import { Separator } from "./ui/separator"
import { cn } from "@/lib/utils"
import { useChatWidget } from "@/hooks/use-chat-widget"
import { useAuth } from "@/hooks/use-auth"
import { intelligentChatAction } from "@/lib/actions"
import { Badge } from "./ui/badge"
import { useIsMobile } from "@/hooks/use-mobile"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"
import Image from "next/image"

type ChatWidgetProps = {
    variant?: 'ai' | 'customer';
    tooltipMessage?: string;
    businessName?: string;
    businessLogo?: string;
}

const GuestChatForm = () => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            console.log("Selected file:", file.name);
            // Handle the file upload logic here
        }
    };
    
    return (
        <div className="p-4 space-y-4 max-h-[80vh] overflow-y-auto">
            <div className="text-center">
                <h3 className="font-semibold text-lg">Contact Us</h3>
                <p className="text-sm text-muted-foreground">We'll get back to you as soon as possible.</p>
            </div>
            <div className="space-y-2">
                <Label htmlFor="guest-name">Name</Label>
                <Input id="guest-name" placeholder="Your Name" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="guest-subject">Subject</Label>
                <Input id="guest-subject" placeholder="Question about a product" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="guest-email">Email address</Label>
                <Input id="guest-email" type="email" placeholder="you@example.com" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="guest-message">How can we help?</Label>
                <div className="relative">
                    <Textarea id="guest-message" placeholder="Your message..." className="min-h-[100px] pr-20 resize-none" />
                    <div className="absolute bottom-2 right-2 flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" onClick={handleImageUploadClick}>
                            <ImagePlus className="w-5 h-5" />
                        </Button>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden"
                            accept="image/*"
                        />
                         <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                            <Smile className="w-5 h-5" />
                        </Button>
                    </div>
                </div>
            </div>
            <Button className="w-full">Send Message</Button>
        </div>
    )
}

const mockChatHistory = [
    {
        id: '1',
        name: 'ClayWorks',
        avatarUrl: 'https://placehold.co/40x40.png',
        lastMessage: 'Hello! Yes, we have a few left.',
        timestamp: '2m ago',
        unread: 2,
    },
    {
        id: '2',
        name: 'John Doe',
        avatarUrl: 'https://placehold.co/40x40.png',
        lastMessage: 'Great, thanks for the update!',
        timestamp: '1h ago',
        unread: 0,
    },
    {
        id: '3',
        name: 'EcoThreads',
        avatarUrl: 'https://placehold.co/40x40.png',
        lastMessage: 'Your order has been shipped.',
        timestamp: '1d ago',
        unread: 0,
    },
];


const LoggedInChat = () => {
    const { newChatTarget, clearNewChatTarget, aiProductData, initialMessage, setInitialMessage } = useChatWidget();
    const [view, setView] = useState<'list' | 'conversation'>('list');
    const [selectedChat, setSelectedChat] = useState<any | null>(null);
    const [chatHistory, setChatHistory] = useState(mockChatHistory);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [conversation, setConversation] = useState<any[]>([]);
    const [attachedImage, setAttachedImage] = useState<string | null>(null);

    const aiChat = {
        id: 'ai-assistant',
        name: 'TSAI',
        avatarUrl: '',
        lastMessage: 'Your friendly AI assistant.',
        timestamp: 'Online',
        unread: 0,
        isAiAssistant: true,
    };

    useEffect(() => {
        if (newChatTarget) {
            let targetChat;
            if (newChatTarget.isAiAssistant) {
                targetChat = aiChat;
            } else {
                const existingChat = chatHistory.find(c => c.name === newChatTarget.name);
                if (existingChat) {
                    targetChat = existingChat;
                } else {
                     const newConversationTarget = {
                        id: `chat-${Date.now()}-${Math.random()}`,
                        name: newChatTarget.name,
                        avatarUrl: newChatTarget.avatarUrl || 'https://placehold.co/40x40.png',
                        lastMessage: newChatTarget.welcomeMessage || '',
                        timestamp: 'Just now',
                        unread: 0,
                    };
                    setChatHistory(prev => [newConversationTarget, ...prev]);
                    targetChat = newConversationTarget;
                }
            }
            setSelectedChat(targetChat);
            
            let initialConvo = [];
            if (newChatTarget.welcomeMessage) {
                initialConvo.push({ author: 'ai', text: newChatTarget.welcomeMessage });
            }
            if (initialMessage) {
                initialConvo.push({ author: 'user', text: initialMessage });
            }
            setConversation(initialConvo);
            setView('conversation');
        } else {
            setView('list');
        }
    }, [newChatTarget, initialMessage]);

    useEffect(() => {
        const handleInitialMessage = async () => {
            if (initialMessage && selectedChat?.isAiAssistant) {
                setIsSubmitting(true);
                try {
                     const result = await intelligentChatAction({ message: initialMessage });
                    const aiResponse = { 
                        author: 'ai', 
                        text: result.response,
                        imageUrl: result.imageUrl
                    };
                    setConversation(prev => [...prev, aiResponse]);
                } catch (error) {
                    console.error("Error with intelligent chat:", error);
                     const aiResponse = { 
                        author: 'ai', 
                        text: "Sorry, I encountered an error. Please try again." 
                    };
                    setConversation(prev => [...prev, aiResponse]);
                } finally {
                    setIsSubmitting(false);
                    setInitialMessage(null); // Clear initial message after processing
                }
            }
        };

        handleInitialMessage();

    }, [initialMessage, selectedChat, setInitialMessage]);
    
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const dataUrl = e.target?.result as string;
                setAttachedImage(dataUrl);
            };
            reader.readAsDataURL(file);
        }
        // Reset file input to allow selecting the same file again
        if (event.target) {
            event.target.value = '';
        }
    };

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if ((!message.trim() && !attachedImage) || !selectedChat) return;

        const userMessage = { author: 'user', text: message, imageUrl: attachedImage };
        setConversation(prev => [...prev, userMessage]);
        
        if (selectedChat.isAiAssistant) {
            setIsSubmitting(true);
            const messageToSend = message;
            const imageToSend = attachedImage;
            setMessage('');
            setAttachedImage(null);
            try {
                const result = await intelligentChatAction({ message: messageToSend, imageUrl: imageToSend || undefined });

                const aiResponse = { 
                    author: 'ai', 
                    text: result.response,
                    imageUrl: result.imageUrl,
                };
                setConversation(prev => [...prev, aiResponse]);
                
            } catch (error) {
                console.error("Error with intelligent chat:", error);
                const aiResponse = { 
                    author: 'ai', 
                    text: "Sorry, I encountered an error. Please try again." 
                };
                setConversation(prev => [...prev, aiResponse]);
            } finally {
                setIsSubmitting(false);
            }
        } else {
            // Logic for regular user-to-user chat
            setMessage('');
            setAttachedImage(null);
        }
    };

    const handleSelectChat = (chat: typeof mockChatHistory[0]) => {
        setSelectedChat(chat);
        setConversation([]);
        setView('conversation');
    };
    
    const handleGoBack = () => {
        setView('list');
        setSelectedChat(null);
        clearNewChatTarget();
    }

    const handleDeleteChat = (e: React.MouseEvent, chatId: string) => {
        e.stopPropagation();
        setChatHistory(prev => prev.filter(chat => chat.id !== chatId));
    };

    const handleFileUploadClick = () => {
        fileInputRef.current?.click();
    };

    if (view === 'conversation' && selectedChat) {
        return (
            <div className="flex flex-col h-full">
                <div className="p-4 border-b flex items-center gap-3 bg-secondary/50">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleGoBack}>
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                    <Avatar>
                        {selectedChat.isAiAssistant ? (
                            <div className="flex items-center justify-center h-full w-full bg-primary/20 text-primary">
                                <Bot className="w-5 h-5"/>
                            </div>
                        ) : (
                            <>
                                <AvatarImage src={selectedChat.avatarUrl} data-ai-hint="person face" />
                                <AvatarFallback>{selectedChat.name.substring(0, 2)}</AvatarFallback>
                            </>
                        )}
                    </Avatar>
                    <h3 className="text-lg font-semibold font-headline">{selectedChat.name}</h3>
                </div>
                <div className="flex-1 p-4 overflow-y-auto space-y-4">
                     {conversation.map((msg, index) => (
                        <div key={index} className={cn("flex items-end gap-2", msg.author === 'user' && 'justify-end')}>
                             {msg.author === 'ai' && (
                                 <Avatar className="h-8 w-8">
                                    {selectedChat.isAiAssistant ? (
                                        <div className="flex items-center justify-center h-full w-full bg-primary/20 text-primary">
                                            <Bot className="w-5 h-5"/>
                                        </div>
                                    ) : (
                                        <>
                                            <AvatarImage src={selectedChat.avatarUrl} data-ai-hint="person face" />
                                            <AvatarFallback>{selectedChat.name.substring(0, 2)}</AvatarFallback>
                                        </>
                                    )}
                                </Avatar>
                             )}
                            <div className={cn("rounded-lg p-3 max-w-xs", msg.author === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                                {msg.imageUrl && (
                                    <Image src={msg.imageUrl} alt="Attached image" width={200} height={200} className="mb-2 rounded-lg"/>
                                )}
                                {msg.text && <p className="whitespace-pre-wrap">{msg.text}</p>}
                            </div>
                        </div>
                    ))}
                    {isSubmitting && (
                        <div className="flex items-end gap-2">
                            <Avatar className="h-8 w-8">
                                <div className="flex items-center justify-center h-full w-full bg-primary/20 text-primary">
                                    <Bot className="w-5 h-5"/>
                                </div>
                            </Avatar>
                            <div className="rounded-lg bg-muted p-3 max-w-xs">
                                <p className="animate-pulse">Thinking...</p>
                            </div>
                        </div>
                    )}
                </div>
                <Separator />
                <form className="p-4 space-y-2" onSubmit={handleSendMessage}>
                     {attachedImage && (
                        <div className="relative w-20 h-20">
                            <Image src={attachedImage} alt="Attachment preview" layout="fill" className="rounded-lg object-cover" />
                            <Button
                                type="button"
                                variant="destructive"
                                size="icon"
                                className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
                                onClick={() => setAttachedImage(null)}
                            >
                                <X className="h-4 w-4"/>
                            </Button>
                        </div>
                     )}
                    <div className="relative flex items-center gap-2">
                         {selectedChat.isAiAssistant && (
                            <>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="absolute left-1 h-8 w-8 text-muted-foreground"
                                    onClick={handleFileUploadClick}
                                >
                                    <Paperclip className="w-5 h-5" />
                                </Button>
                                <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} accept="image/*" />
                            </>
                        )}
                        <Input 
                          placeholder="Type a message..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          disabled={isSubmitting}
                          className={cn(selectedChat.isAiAssistant && "pl-10")}
                        />
                        <Button type="submit" size="icon" className="shrink-0" disabled={isSubmitting}>
                            <Send />
                            <span className="sr-only">Send</span>
                        </Button>
                    </div>
                </form>
            </div>
        );
    }

    const ChatListItem = ({ chat }: { chat: any }) => {
        const itemRef = useRef<HTMLDivElement>(null);
        const startX = useRef(0);
        const currentX = useRef(0);
        const isDragging = useRef(false);
    
        const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
            const target = e.target as HTMLElement;
            if (target.closest('[data-radix-dropdown-menu-trigger]')) return;
            startX.current = e.clientX;
            isDragging.current = true;
            (e.target as HTMLElement).setPointerCapture(e.pointerId);
            if (itemRef.current) itemRef.current.style.transition = 'none';
        };
    
        const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
            if (!isDragging.current || !itemRef.current) return;
            currentX.current = e.clientX;
            const deltaX = currentX.current - startX.current;
            if (deltaX < 0) {
                itemRef.current.style.transform = `translateX(${Math.max(deltaX, -80)}px)`;
            }
        };
    
        const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
            if (!isDragging.current || !itemRef.current) return;
            isDragging.current = false;
            
            const deltaX = currentX.current - startX.current;
            
            itemRef.current.style.transition = 'transform 0.3s ease';
            if (deltaX < -40) {
                itemRef.current.style.transform = 'translateX(-80px)';
            } else {
                itemRef.current.style.transform = 'translateX(0px)';
            }

            if (Math.abs(deltaX) < 10) {
                 handleSelectChat(chat);
            }
    
            (e.target as HTMLElement).releasePointerCapture(e.pointerId);
        };

        return (
            <div className="relative bg-background overflow-hidden">
                {chat.id !== 'ai-assistant' && (
                    <Button
                        variant="destructive"
                        className="absolute right-0 top-0 bottom-0 w-20 h-full flex items-center justify-center rounded-none z-10"
                        onClick={(e) => handleDeleteChat(e, chat.id)}
                    >
                        <Trash2 className="w-5 h-5" />
                    </Button>
                )}
                <div
                    ref={itemRef}
                    className="relative w-full bg-background z-20 cursor-pointer touch-pan-y"
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                >
                    <div className="flex items-center gap-3 p-3 hover:bg-accent border-b">
                        <Avatar>
                            {chat.isAiAssistant ? (
                                <div className="h-full w-full flex items-center justify-center bg-primary/20 text-primary rounded-full">
                                    <Bot className="w-5 h-5"/>
                                </div>
                            ) : (
                                <>
                                    <AvatarImage src={chat.avatarUrl} />
                                    <AvatarFallback>{chat.name.substring(0, 2)}</AvatarFallback>
                                </>
                            )}
                        </Avatar>
                        <div className="flex-1 overflow-hidden">
                            <p className="font-semibold truncate">{chat.name}</p>
                            <p className="text-sm text-muted-foreground truncate">{chat.lastMessage}</p>
                        </div>
                        <div className="flex flex-col items-end">
                            <p className="text-xs text-muted-foreground">{chat.timestamp}</p>
                            {chat.unread > 0 ? (
                                <span className="text-xs bg-primary text-primary-foreground rounded-full h-5 w-5 flex items-center justify-center mt-1">{chat.unread}</span>
                            ) : (
                                chat.id !== 'ai-assistant' && (
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 mt-1" onClick={e => e.stopPropagation()}>
                                                <MoreVertical className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem onClick={(e) => handleDeleteChat(e, chat.id)} className="text-destructive">
                                                <Trash2 className="mr-2 h-4 w-4" /> Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                )
                            )}
                        </div>
                    </div>
                </div>
            </div>
        )
    };
    
    return (
        <div className="flex flex-col h-full">
            <div className="p-4 border-b">
                <h3 className="text-lg font-semibold font-headline">Messages</h3>
            </div>
            <div className="flex-1 overflow-y-auto">
                 <ChatListItem chat={aiChat} />
                 {chatHistory.map(chat => (
                    <ChatListItem key={chat.id} chat={chat} />
                ))}
            </div>
        </div>
    );
};


export function ChatWidget({ variant = 'customer', tooltipMessage, businessName, businessLogo }: ChatWidgetProps) {
    const { open, setOpen, setNewChatTarget, setInitialMessage } = useChatWidget();
    const { isLoggedIn, user } = useAuth();
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    const [tooltipInputValue, setTooltipInputValue] = useState('');
    const [isTooltipInputFocused, setIsTooltipInputFocused] = useState(false);
    const isAiVariant = variant === 'ai';
    const notificationRef = useRef<HTMLDivElement>(null);
    const isMobile = useIsMobile();


    useEffect(() => {
        if (!isAiVariant || open) return;
        
        const hasSeenNotification = sessionStorage.getItem('hasSeenChatNotification');
        if (hasSeenNotification) return;

        const showTimer = setTimeout(() => {
            setIsNotificationOpen(true);
            sessionStorage.setItem('hasSeenChatNotification', 'true');

            const hideTimer = setTimeout(() => {
                setIsNotificationOpen(false);
            }, 5000); // Hide after 5 seconds

            return () => clearTimeout(hideTimer);
        }, 1000); // Show after 1 second

        return () => clearTimeout(showTimer);
    }, [isAiVariant, open]);
    
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
                setIsNotificationOpen(false);
            }
        };

        if (isNotificationOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isNotificationOpen]);

    const handleChatOpen = (initialMsg: string | null = null) => {
        setIsNotificationOpen(false);
        setInitialMessage(initialMsg);
        if (isAiVariant) {
            setNewChatTarget({
                name: 'TSAI',
                avatarUrl: '',
                welcomeMessage: 'Hi, I am TSAI, your AI assistant. How can I help you today?',
                isAiAssistant: true,
            });
        } else {
             setNewChatTarget({
                name: businessName || 'Support',
                avatarUrl: businessLogo || '',
                welcomeMessage: `Hi, 👋 I am ${businessName || 'Chima'}. I'm happy to assist you`,
            });
        }
        setOpen(true);
    }
    
    const handleTooltipSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && tooltipInputValue.trim()) {
            handleChatOpen(tooltipInputValue);
            setTooltipInputValue('');
        }
    }

    const renderNotificationContent = () => {
        if (isAiVariant) {
            return (
                <div className="relative p-2">
                    <Input
                        placeholder="Hi, I am TSAI, your AI assistant. How can I help?"
                        className="bg-transparent text-foreground border-0 border-b border-gray-300 focus:border-b-primary focus-visible:ring-0 focus-visible:ring-offset-0 rounded-none h-auto p-1 w-full pr-8"
                        value={tooltipInputValue}
                        onChange={(e) => setTooltipInputValue(e.target.value)}
                        onKeyDown={handleTooltipSubmit}
                        onFocus={() => setIsTooltipInputFocused(true)}
                        onBlur={() => setIsTooltipInputFocused(false)}
                    />
                    {isTooltipInputFocused && (
                        <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 text-muted-foreground">
                            <Paperclip className="w-5 h-5"/>
                        </Button>
                    )}
                </div>
            )
        }
        if (tooltipMessage) {
            return <p className="p-2">{tooltipMessage}</p>;
        }
        return null;
    }

    const ChatTrigger = (
        <Button
            className={cn(
                "rounded-full shadow-lg text-white",
                "h-14 w-14",
                isAiVariant ? 'bg-gradient-to-br from-blue-500 to-cyan-400 animate-electric-pulse' : 'bg-[#00C2D1]'
            )}
            size="icon"
            onClick={() => handleChatOpen()}
        >
            {isAiVariant ? <Bot className="h-8 w-8" /> : <MessageSquare className="h-8 w-8" />}
            <span className="sr-only">Open Chat</span>
        </Button>
    )

    const ChatContent = (
        <div className="h-full">
            {isLoggedIn ? <LoggedInChat /> : <GuestChatForm />}
        </div>
    )

    return (
        <div className="fixed bottom-20 lg:bottom-4 right-4 z-50 pointer-events-auto">
            {isNotificationOpen && (
                 <div
                    ref={notificationRef}
                    className={cn(
                        "fixed mr-4 bg-background border shadow-lg text-foreground max-w-xs rounded-xl transition-all duration-300",
                        isAiVariant && "p-2 w-72",
                        isAiVariant && isTooltipInputFocused && "h-16",
                        isAiVariant && !isTooltipInputFocused && "h-12"
                    )}
                    style={{ 
                        bottom: '5.5rem', 
                        right: '1rem', 
                        zIndex: 49
                    }}
                 >
                    {renderNotificationContent()}
                 </div>
            )}

            {isMobile ? (
                 <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>{ChatTrigger}</DialogTrigger>
                    <DialogContent className="h-[80vh] w-full max-w-full p-0 m-0 border-0 rounded-none flex flex-col fixed bottom-0 top-auto translate-y-0 data-[state=closed]:slide-out-to-bottom-full data-[state=open]:slide-in-from-bottom-full">
                        <DialogHeader className="sr-only">
                            <DialogTitle>Chat Window</DialogTitle>
                            <DialogDescription>
                                Chat with vendors or the AI assistant.
                            </DialogDescription>
                        </DialogHeader>
                        {ChatContent}
                    </DialogContent>
                </Dialog>
            ) : (
                <Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                        {ChatTrigger}
                    </PopoverTrigger>
                    
                    <PopoverContent 
                        className="w-96 p-0 z-50 h-[60vh] " 
                        side="left" 
                        align="end" 
                        sideOffset={12}
                    >
                        {ChatContent}
                    </PopoverContent>
                </Popover>
            )}
        </div>
    )
}
