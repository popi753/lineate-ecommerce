import { changeInputVisibility, cn } from "@/helpers";

type inputProps = React.InputHTMLAttributes<HTMLInputElement> & {
    type: string;
    id: string;
    labelPlaceholder: string;
    required: boolean;
    error: string;
    Icon?: React.ElementType;
    value?: string;
    setValue?: React.Dispatch<React.SetStateAction<string>>;
};

export default function Input({
    type,
    id,
    labelPlaceholder,
    required,
    error,
    Icon,
    setValue,
    ...props
}: inputProps) {

    return (
        <>
            <div className="relative flex flex-1">
                <input
                    {...props}
                    type={type}
                    onChange={(e) => setValue && setValue(e.target.value)}
                    name={id}
                    id={id}
                    autoComplete={type === "password" ? "off" : "on"}
                    required={required}
                    className={cn("peer h-10 p-0 pl-3 border border-gray-300 rounded-md text-blue-950 flex-1",
                        {
                            "border-red-500 border-2": error
                        })}
                />

                <label
                    htmlFor={id}
                    className="absolute top-3 left-3 text-blue-950 text-sm peer-focus:hidden peer-not-placeholder-shown:hidden"
                >
                    {labelPlaceholder}{" "}
                    {required ? (
                        <span className="text-red-500">*</span>
                    ) : null}{" "}
                </label>
                {type === "password" && Icon ? (
                    <div
                        className="flex items-center justify-center absolute top-1/2 right-2 -translate-y-1/2 w-5 h-5 cursor-pointer hover:bg-gray-200 rounded-xl"
                        onClick={(e) => changeInputVisibility(e)}
                    >
                        <Icon />
                    </div>
                ) : null}
                {error && <span className="text-red-500 text-xs absolute left-1.5 top-12 h-4">{error}</span>}
            </div>
        </>
    );
}
