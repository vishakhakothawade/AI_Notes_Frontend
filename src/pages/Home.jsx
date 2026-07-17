
import { useEffect, useState } from "react";
import api from "../api/api";
import NoteForm from "../components/NoteForm";
import NoteList from "../components/NoteList";
import SearchBar from "../components/SearchBar";
import "../index.css";

function Home() {

    const [notes, setNotes] = useState([]);
    const [editingNote, setEditingNote] = useState(null);

    const getNotes = async () => {
        try {
            const response = await api.get("/notes");
            setNotes(response.data.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getNotes();
    }, []);

    return (
        <div className="max-w-4xl mx-auto p-8">

            <h1 className="text-4xl font-bold text-center mb-8">AI Notes App</h1>

            <SearchBar setNotes={setNotes} />

            <NoteForm getNotes={getNotes} editingNote={editingNote} setEditingNote={setEditingNote} />

            <NoteList
                notes={notes}
                getNotes={getNotes} setEditingNote={setEditingNote}
            />

        </div>
    );
}

export default Home;