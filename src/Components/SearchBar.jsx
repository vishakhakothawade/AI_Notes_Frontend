import { useState } from "react";
import api from "../api/api";
import { toast } from "react-toastify";

function SearchBar({ setNotes }) {
    const [query, setQuery] = useState("");

    const searchNotes = async () => {

    if (!query.trim()) {
        toast.error("Please enter search text.");
        return;
    }

    try {

        const response = await api.post("/notes/search", {
            query
        });

        setNotes(response.data.data);

        if (response.data.data.length === 0) {
            toast.info("No matching notes found.");
        }

    } catch (error) {
        console.error(error);
        toast.error("Search failed.");
    }
};
    return (
        <div className="bg-white shadow rounded-lg p-5 mb-6">
            <div className="flex gap-3">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search notes using AI..."
                    className="flex-1 border rounded-lg px-4 py-3"
                />

                <button
                    onClick={searchNotes}
                    className="bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700"
                >
                    Search
                </button>
            </div>
        </div>
    );
}

export default SearchBar;