
"use client"

import { cn } from "@/lib/utils";
import { User, Store, Briefcase, CreditCard, Truck, PackagePlus, CheckCircle2, Check } from "lucide-react";
import { useEffect, useRef } from "react";

type StepperProps = {
    currentStep: number;
    steps: { num: number; title: string }[];
};

const iconMap: { [key: string]: React.ElementType } = {
    "Account": User,
    "Store Details": Store,
    "Business Info": Briefcase,
    "Payment": CreditCard,
    "Shipping": Truck,
    "First Product": PackagePlus,
    "Review": CheckCircle2
};


export function Stepper({ currentStep, steps }: StepperProps) {
    const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const activeStepRef = stepRefs.current[currentStep - 1];
        if (activeStepRef) {
            activeStepRef.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center'
            });
        }
    }, [currentStep]);

    return (
      <div className="w-full overflow-x-auto no-scrollbar pb-4">
        <div className="relative flex items-start justify-between min-w-[500px] md:min-w-full">
          <div
            className="absolute top-5 left-0 h-0.5 bg-gray-200"
            style={{ width: `calc(100% - ${steps.length > 0 ? 1 / steps.length * 100 : 0}%)` }}
          />
          <div
            className="absolute top-5 left-0 h-0.5 bg-primary transition-all duration-300"
            style={{
              width: `calc(${((currentStep - 1) / (steps.length - 1)) * 100}%)`,
            }}
          />
          {steps.map((item, index) => {
            const Icon = iconMap[item.title] || User;
            const isActive = currentStep === item.num;
            const isCompleted = currentStep > item.num;
  
            return (
              <div
                key={item.num}
                ref={el => stepRefs.current[index] = el}
                className="flex flex-col items-center gap-2 w-24 text-center z-10 shrink-0"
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
                    {isCompleted ? (
                        <Check className="w-5 h-5"/>
                    ) : (
                        <Icon className="h-5 w-5" />
                    )}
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
