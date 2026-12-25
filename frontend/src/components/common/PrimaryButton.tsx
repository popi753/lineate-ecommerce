import { cn } from "@/helpers/utils";

type PrimaryButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    size: "small" | "big";
    children: React.ReactNode;
};

export default function PrimaryButton({ size, children, ...props }: PrimaryButtonProps) {
    return (
        <button {...props}
            className={cn("bg-orange-600 text-white rounded-xl w-full hover:scale-110 py-3.5 flex justify-center items-center disabled:cursor-wait! disabled:opacity-50 disabled:hover:scale-100",
                props.className,
                {
                    "h-10 px-5 py-2.5 text-sm": size === "small",
                    "h-14 px-14 py-4 text-base": size === "big"
                })}>
            <span
                className="flex flex-row items-center justify-center gap-2 font-bold text-sm leading-none capitalize">
                {children}
            </span>
        </button>
    );
};