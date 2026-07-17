import {useEffect, useState} from "react";
import api from "../api/api";
import { toast } from 'react-toastify';

function NoteList({notes, getNotes, setEditingNote}){
    const [summarizedNotes, setSummarizedNotes] = useState({});
    const [showModal, setShowModal] = useState(false);
    const [summary, setSummary] = useState("");

    const deleteNote=async(id)=>{
        try{
            await api.delete(`/notes/${id}`);
            toast.success("Note deleted successfully!");
            getNotes();
        } catch (error) {
            console.error("Error deleting note:", error);
            toast.error("Error deleting note.");
        }
    };

    const summarizeNote=async(id)=>{
        try{
            const response=await api.post(`/notes/${id}/summarize`);
            setSummary(response.data.summary);
            setShowModal(true);
            toast.success("Note summarized successfully!");
        } catch (error) {
            console.error("Error summarizing note:", error);
            toast.error("Error summarizing note.");
        }
    };

    
    return(
        
        <div className="bg-white rounded-lg shadow-md p-5 mb-4">

            <h2 className="text-xl font-bold">Notes</h2>

            {notes.map((note) => (
                <div key={note.id} className="border-b border-gray-200 py-4">
                    <h3 className="text-xl font-bold" >{note.title}</h3>
                    <p className="text-gray-600 mt-2">
                        {note.content}
                    </p>
                    <div className="flex gap-3 mt-4">
                        <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 mr-2" onClick={() => setEditingNote(note)}>
                            Edit
                        </button>
                        <button onClick={() => deleteNote(note.id)} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
                            Delete
                        </button>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 ml-2" onClick={() => summarizeNote(note.id)}>
                            Summary
                        </button>
                    </div>                
                </div>
            ))}
            {showModal && (
               <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
                    <div className="bg-white rounded-lg p-6 w-[500px]">
                    <h2 className="text-xl font-bold mb-4">AI Summary</h2>

                    <p>{summary}</p>

                    <button
                        onClick={() => setShowModal(false)}
                        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
                    >
                        Close
                    </button>
                    </div>
                </div>
                )}

        </div>

    )

}

export default NoteList;