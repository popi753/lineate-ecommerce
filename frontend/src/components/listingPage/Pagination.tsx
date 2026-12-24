import { Link } from "react-router";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components";

type paginationProps = {
    page: string,
    setPage: React.Dispatch<React.SetStateAction<string>>;
    pageArr: (string | number)[];
}

export default function Pagination({ page, setPage, pageArr }: paginationProps) {

    return (
            <div className="flex flex-col">
                <div className="flex items-center justify-center gap-2">
                    {page !== "1" &&
                        <Link
                            className="w-5 h-5 flex items-center justify-center hover:bg-gray-300 rounded-2xl"
                            to={"?page=" + (page == "1" ? 1 : Number(page) - 1)}
                            onClick={() => {
                                setPage((Number(page) - 1).toString());
                            }}
                        >
                            <ArrowLeftIcon />
                        </Link>
                    }

                    {pageArr.map((pageNum, index) => {
                        if (pageNum === '...') {
                            return <button key={index} className="w-8 h-8 bg-transparent border-2 border-gray-300 rounded-sm text-black text-sm font-bold leading-5 hover:bg-gray-200">...</button>;
                        }
                        return (
                            <Link key={index} to={`?page=${pageNum}`} onClick={() => setPage(String(pageNum))}>
                                <button className={"w-8 h-8 bg-transparent border-2 border-gray-300 rounded-sm text-black text-sm font-bold leading-5  hover:bg-gray-200" + (page == String(pageNum) ? "active-page" : "")}>
                                    {pageNum}
                                </button>
                            </Link>
                        );
                    })}
                    {page !== String(pageArr[pageArr.length - 1]) &&
                        <Link to={"?page=" + (Number(page) == pageArr[pageArr.length - 1] ? page : Number(page) + 1)}
                            onClick={() => { setPage((Number(page) + 1).toString()) }}
                            className="w-5 h-5 flex items-center justify-center hover:bg-gray-300 rounded-2xl">
                            <ArrowRightIcon />
                        </Link>
                    }
                </div>
            </div>
    )
}