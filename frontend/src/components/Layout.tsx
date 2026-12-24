import { Outlet, Link } from "react-router"

export default function Layout() {

    return (
        <>
            <header className="flex h-14">
                <nav className="flex flex-1 flex-row justify-between py-2 px-12">
                    <Link to={"/"} className="h-4">
                        <span className="text-xl font-bold">
                            Lineate E-commerce
                        </span>
                    </Link>
                </nav>
            </header>
            <main>
                <Outlet />
            </main>
        </>
    )
}

