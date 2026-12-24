import { useCallback } from "react"
import { Input, PrimaryButton, FilterIcon } from "@/components";
import { useDetailsMenu } from "@/hooks";

type filterProps = {
    setFrom: React.Dispatch<React.SetStateAction<string>>;
    setTo: React.Dispatch<React.SetStateAction<string>>;
}

export default function FilterTab({ setFrom, setTo }: filterProps) {

    const detailsRef = useDetailsMenu();

    const handleSubmit = useCallback((e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFrom((e.target as HTMLFormElement).from.value);
        setTo((e.target as HTMLFormElement).to.value);
    }, [setFrom, setTo]);

    return (
        <>
            <details ref={detailsRef} className="relative">
                <summary className="flex items-center gap-2 text-sm cursor-pointer">
                    <FilterIcon />
                    <span >Filter</span>
                </summary>
                <div className="w-auto flex flex-col absolute -right-4 top-8 rounded-lg border bg-white">
                    <div className=" flex flex-col gap-5 h-max p-4 ">
                        <p>Select Price</p>
                        <form className="flex flex-col gap-2.5" onSubmit={(e) => handleSubmit(e)}>
                            <div className="flex flex-row gap-2.5">
                                <Input type="number" placeholder=" " error="" labelPlaceholder="From" id="from" required={false} />
                                <Input type="number" placeholder=" " error="" labelPlaceholder="To" id="to" required={false} />
                            </div>
                            <PrimaryButton
                                size="small"
                                type="submit"
                                className="self-end hover:scale-105"
                            >Apply</PrimaryButton>
                        </form>
                    </div>
                </div>
            </details>
        </>
    )
}