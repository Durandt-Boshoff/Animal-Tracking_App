import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faMagnifyingGlass,
    faBars,
    faXmark,
} from "@fortawesome/free-solid-svg-icons";
import Sidebar from "../components/sidebar";
import { initialGroups } from "../data/initialData";
import { useAuth } from "../context/authContext";

export default function Home() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    const { logout } = useAuth();

    return (
        <div className="flex">
            <Sidebar 
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                onLogout={logout}
            />

            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black opacity-50 z-10"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            <main className="min-w-0 flex-1">
                <header className="flex items-center gap-4 px-6 py-4 md:hidden">
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="text-text"
                        aria-label="Toggle Sidebar"
                    >
                        <FontAwesomeIcon
                            icon={isSidebarOpen ? faXmark : faBars}
                            size="2x"
                        />
                    </button>
                    <h1 className="text-lg font-semibold text-text">
                        ATA
                    </h1>
                </header>

                <div className="px-6 py-6 flex flex-col gap-6">
                    <div>
                        <h1 className="text-2xl font-semibold text-text">
                            Animals
                        </h1>
                        <p className="text-sm text-text">
                            Manage and keep track of your animals.
                        </p>
                    </div>

                    <div className="mx-auto flex w-full max-w-md items-center gap-3 rounded-xl border border-primary/30 bg-background px-4 py-3 text-text">
                        <FontAwesomeIcon icon={faMagnifyingGlass} />

                        <input
                            type="text"
                            placeholder="Search animal groups..."
                            value={searchTerm}
                            onChange={(event) => setSearchTerm(event.target.value)}
                            className="w-full text-sm outline-none"
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {initialGroups
                            .filter((group) => 
                                group.name.toLowerCase().includes(searchTerm.toLowerCase())
                            )
                            .map((group) => (
                                <div
                                    key={group.id}
                                    className="rounded-2xl border border-primary/15 py-4 transition hover:bg-hover"
                                >
                                    <div className="mb-4 flex h-40 items-center justify-center rounded-xl bg-secondary/20">
                                        <span className="text-secondary">
                                            Images coming soon
                                        </span>
                                    </div>

                                    <h2 className="font-semibold text-text">
                                        {group.name}
                                    </h2>

                                    <p className="mt-1 text-sm text-text/70">
                                        {group.description}
                                    </p>
                                </div>
                            ))}
                    </div>
                </div>
            </main>
        </div>
    );
}