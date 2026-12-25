import { ArrowDown } from "@/components";
import { useDetailsMenu } from "@/hooks";

type sorterProps = {
  sort: string,
  setSort: React.Dispatch<React.SetStateAction<string>>;
};

export default function SorterTab({ sort, setSort }: sorterProps) {

  const detailsRef = useDetailsMenu();

  return (
    <>
      <details ref={detailsRef} className="relative">
        <summary className="flex items-center gap-1 text-sm cursor-pointer">
          <p className="text-sm px-0 py-2">{sort === "created_at" ? "New Products First" :
            sort === "-price" ? "Price, high to low" :
              sort === "price" ? "Price, low to high" : "Sort by"}</p>
          <ArrowDown />
        </summary>
        <div className="w-48 flex flex-col absolute -right-4 top-8 rounded-lg border bg-white">
          <div className="items-start gap-2 px-2 py-2 dropdown-container">
            <p className="text-sm font-bold px-2">Sort by</p>
            <ul className="flex flex-col items-start">
              <li className="w-full text-left rounded-xl text-sm hover:bg-gray-200 p-2 cursor-pointer" onClick={() => { setSort("created_at") }}> <span> New Products First </span></li>
              <li className="w-full text-left rounded-xl text-sm hover:bg-gray-200 p-2 cursor-pointer" onClick={() => { setSort("-price") }}> <span> Price, high to low</span></li>
              <li className="w-full text-left rounded-xl text-sm hover:bg-gray-200 p-2 cursor-pointer" onClick={() => { setSort("price") }}> <span> Price, low to high</span></li>
            </ul>
          </div>
        </div>
      </details>
    </>
  );
}