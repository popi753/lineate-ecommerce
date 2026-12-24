import { Outlet, Link } from "react-router"
import { useUser } from "@/context";
import { AvatarIcon } from "@/components";

export default function Layout() {

    const { user } = useUser();
    const loggedIn = Boolean(user);

    return (
        <>
            <header className="flex h-14">
                <nav className="flex flex-1 flex-row justify-between py-2 px-12">
                    <Link to={"/"} className="h-4">
                        <span className="text-xl font-bold">
                            Lineate E-commerce
                        </span>
                    </Link>

                    {!loggedIn &&
                        <Link to={"/auth"}>
                            <div className="flex gap-2">
                                <AvatarIcon />
                                Log in / register
                            </div>
                        </Link>
                    }

                </nav>
            </header>
            <main>
                <Outlet />
            </main>
        </>
    )
}

