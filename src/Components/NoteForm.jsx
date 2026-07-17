import {useState , useEffect} from "react";
import api from "../api/api";
import { toast } from 'react-toastify';

function NoteForm({getNotes, editingNote, setEditingNote}){
 
    const saveNote=async()=>{
        try{
                if(editingNote){
                    await api.put(`/notes/${editingNote.id}`,{title,content});
                    toast.success("Note updated successfully!");
                    setEditingNote(null);
                } else {
                    const response=await api.post("/notes",{title,content});
                    toast.success("Note saved successfully!");
                    getNotes();
                    setTitle("");
                    setContent("");
                }
            
        }   
        catch(error){
            console.error("Error saving note:",error);
            toast.error("Error saving note.");
        }
    }
    const [title,setTitle]=useState("");

    const [content,setContent]=useState("");

    useEffect(()=>{
        if(editingNote){
            setTitle(editingNote.title);
            setContent(editingNote.content);
        }else{
            setTitle("");
            setContent("");
        }

    }, [editingNote]);

    return(

        <div className="bg-white shadow-lg rounded-lg p-6 mb-8"> 

            <h2 className="text-2xl font-bold mb-4">Add Note</h2>

            <input className="w-full border rounded p-3 mb-4"
                value={title}
                onChange={(e)=>setTitle(e.target.value)}
                placeholder="Title"
            />

            <textarea className="w-full border rounded p-3 mb-4 h-32"
                value={content}
                onChange={(e)=>setContent(e.target.value)}
                placeholder="Content"
            />

            <button  onClick={saveNote} className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">

                {editingNote ? "Update Note" : "Add Note"}

            </button>

        </div>

    )

}

export default NoteForm;