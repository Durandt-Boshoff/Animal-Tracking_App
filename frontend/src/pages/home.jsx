import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faMagnifyingGlass,
    faBars,
    faXmark,
} from "@fortawesome/free-solid-svg-icons";
import Sidebar from "../components/sidebar";

export default function Home() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <div className="flex">
            <Sidebar 
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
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

                <div className="flex flex-col gap-6 mb-8">
                    <div>
                        <h1 className="text-lg font-semibold text-text">
                            Home
                        </h1>
                        <p className="text-sm text-text">
                            Welcome to the Home page!
                        </p>
                    </div>

                    <div className="mx-auto flex w-full max-w-md items-center gap-3 rounded-xl border border-[#e9e1d8] bg-background px-4 py-3 text-text">
                        <FontAwesomeIcon
                            icon={faMagnifyingGlass}
                            className="text-text"
                        />
                        <input
                            type="text"
                            placeholder="Search animals..."
                            value={searchTerm}
                            onChange={(event) => setSearchTerm(event.target.value)}
                            className="w-full bg-transparent text-sm text-text outline-none placeholder:text-[#a49a93]"
                        />
                    </div>
                </div>
            </main>
        </div>
    );
}