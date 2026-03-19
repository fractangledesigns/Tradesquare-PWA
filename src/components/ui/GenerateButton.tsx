
"use client"

import { cn } from "@/lib/utils"
import { Sparkles } from "lucide-react"

type GenerateButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>

export function GenerateButton({ className, ...props }: GenerateButtonProps) {
    return (
        <button
            className={cn(
                "inline-flex items-center gap-2 rounded-lg border border-cyan-400 bg-white px-6 py-2 shadow-md transition-shadow hover:shadow-lg",
                className
            )}
            {...props}
        >
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                generate
            </span>
            <Sparkles className="h-4 w-4 text-cyan-400" />
        </button>
    )
}
