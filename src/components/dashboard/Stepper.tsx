
"use client"

import { cn } from "@/lib/utils";
import { DollarSign, Image as ImageIcon, Tag, Truck } from "lucide-react";

type StepperProps = {
    currentStep: number;
    steps: { num: number; title: string }[];
    setCurrentStep: (step: number) => void;
};

const iconMap: { [key: string]: React.ElementType } = {
    "Product Information": Tag,
    "Media": ImageIcon,
    "Pricing & Inventory": DollarSign,
    "Shipping": Truck,
};

export function Stepper({ currentStep, steps, setCurrentStep }: StepperProps) {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <div className="relative flex items-start justify-between">
          <div
            className="absolute top-5 left-0 h-0.5 bg-gray-200"
            style={{ width: "calc(100% - 2.5rem)" }}
          />
          <div
            className="absolute top-5 left-0 h-0.5 bg-primary transition-all duration-300"
            style={{
              width: `calc(${((currentStep - 1) / (steps.length - 1)) * 100}% - ${((currentStep - 1) / (steps.length - 1)) * 2.5}rem)`,
            }}
          />
          {steps.map((item, index) => {
            const Icon = iconMap[item.title] || Tag;
            const isActive = currentStep === item.num;
            const isCompleted = currentStep > item.num;
  
            return (
              <div
                key={item.num}
                className="flex flex-col items-center gap-2 cursor-pointer w-24 text-center z-10"
                onClick={() => setCurrentStep(item.num)}
              >
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold transition-all duration-300 bg-background border-2",
                    isActive
                      ? "border-primary text-primary scale-110"
                      : isCompleted
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-gray-300 text-gray-500"
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <p
                  className={cn(
                    "text-xs font-medium transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {item.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

    