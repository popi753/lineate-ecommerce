import { CloseIcon } from "@/components";

type FilterAppliedProps = {
    from: string;
    setFrom: (value: string) => void;
    to: string;
    setTo: (value: string) => void;
}

export default function FilterApplied({ from, to, setFrom, setTo }: FilterAppliedProps) {
    return (
        <div className="px-4 py-2 mx-8 flex flex-row items-center gap-1.5 border border-gray-300 rounded-4xl w-fit">
            <p className="text-sm">Price: <span>{from || 0} - {to || "∞"}</span></p>
            <CloseIcon onClick={() => { setFrom(""); setTo("") }} />
        </div>
    )
}