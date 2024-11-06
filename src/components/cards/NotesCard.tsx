import React, {useState} from 'react';
import 'react-quill-new/dist/quill.snow.css';
import {Alert, Card, CardContent, Fab, Skeleton, Tooltip, Typography} from '@mui/material';
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import SaveIcon from '@mui/icons-material/Save';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import CancelIcon from '@mui/icons-material/Cancel';
import {useUser} from '../../hooks/useUser.tsx';
import {useAddNote, useNotesByPatientId, useRemoveNote, useUpdateNote} from '../../hooks/useNotes.ts';
import DOMPurify from 'dompurify';
import {Note} from '../../model/Note.ts';
import Editor from '../RichTextEditor/editor';
import NoteItem from "./NoteItem.tsx";
import './NotesCard.css';

interface NotesProps {
    patientId: number;
}

const NotesCard: React.FC<NotesProps> = ({patientId}) => {
    const [currentNote, setCurrentNote] = useState<string>('');
    const [canPatientRead, setCanPatientRead] = useState<boolean>(false);
    const [editingNoteId, setEditingNoteId] = useState<number | null>(null);
    const [showEditor, setShowEditor] = useState<boolean>(false);
    const {user} = useUser();
    const {notes, isLoading, isError} = useNotesByPatientId(patientId);
    const {mutate: addNote} = useAddNote();
    const {mutate: updateNote} = useUpdateNote();
    const {mutate: removeNote} = useRemoveNote();
    const readableNotes = notes?.filter(note => note.canPatientRead || user && (user.role === 'nurse' || user.role === 'doctor'));
    const MAX_NOTE_LENGTH = 500;
    const [alertShown, setAlertShown] = useState(false);

    if (isLoading) {
        return (
            <div>
                <Skeleton variant="text" width={210} height={40}/>
                <Skeleton variant="rectangular" width="100%" height={300}/>
                <Skeleton variant="text" width={210} height={40}/>
            </div>
        );
    }

    if (isError) {
        return <Alert severity="error">An error occurred while loading notes. Please try again later.</Alert>;
    }

    const stripHtmlTags = (html: string): string => {
        const div = document.createElement('div');
        div.innerHTML = html;
        return div.textContent || div.innerText || '';
    };

    const handleSaveNote = () => {
        const sanitizedContent = DOMPurify.sanitize(currentNote);

        if (stripHtmlTags(sanitizedContent).length > MAX_NOTE_LENGTH) {
            alert(`Note content exceeds the maximum length of ${MAX_NOTE_LENGTH} characters.`);
            return;
        }
        console.log("saving note");
        if (editingNoteId !== null) {
            console.log("updating note");
            updateNote({id: editingNoteId, content: sanitizedContent, canPatientRead, patientId: patientId});
        } else {
            if (notes) {
                addNote({id: 0, content: sanitizedContent, canPatientRead, patientId: patientId});
            }
        }
        setCurrentNote('');
        setCanPatientRead(false);
        setEditingNoteId(null);
        setShowEditor(false);
    };

    const handleEditNote = (note: Note) => {
        setCurrentNote(note.content);
        setCanPatientRead(note.canPatientRead);
        setEditingNoteId(note.id);
        setShowEditor(true);
    };

    const handleCancelEdit = () => {
        setCurrentNote('');
        setCanPatientRead(false);
        setEditingNoteId(null);
        setShowEditor(false);
    };

    const handleDeleteNote = (id: number) => {
        if (notes) {
            const noteToDelete = notes.find(note => note.id === id);
            if (noteToDelete) {
                removeNote({noteId: id, patientId: noteToDelete.patientId});
            }
        }
    }

    const handleEditorChange = (content: string) => {
        if (stripHtmlTags(content).length <= MAX_NOTE_LENGTH) {
            setCurrentNote(content);
            setAlertShown(false);
        } else if (!alertShown) {
            alert(`Note content exceeds the maximum length of ${MAX_NOTE_LENGTH} characters.`);
            setAlertShown(true);
        }
    };

    return (
        <Card className="notes-card"
              sx={{paddingBottom: '0', minWidth: "400px", maxWidth: '500px', position: 'relative'}}>
            <CardContent sx={{padding: '16px'}}>
                <div style={{minWidth: "400px", display: 'flex', alignItems: 'center', gap: '20px'}}>
                    {!showEditor && (
                        <>
                            {(readableNotes && readableNotes.length > 0) ? (
                                <Typography variant="h4">
                                    {user && (user.role === 'nurse' || user.role === 'doctor') ? 'Patient Notes' : 'Your Health Notes'}
                                </Typography>
                            ) : (
                                <Typography variant="h4">No notes available</Typography>
                            )}
                            {user && (user.role === 'nurse' || user.role === 'doctor') && (
                                <Tooltip title="Add Note">
                                    <Fab size="small" color="primary" onClick={() => setShowEditor(true)}>
                                        <NoteAddIcon/>
                                    </Fab>
                                </Tooltip>
                            )}
                        </>
                    )}
                </div>
                {user && (user.role === 'nurse' || user.role === 'doctor') && showEditor && (
                    <div
                        style={{marginTop: '5px', marginBottom: '60px', display: 'flex', gap: '20px'}}>
                        <Editor value={currentNote} onChange={handleEditorChange}/>
                        <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
                            <Tooltip
                                title={canPatientRead ? "Revoke Patient Read Permission" : "Grant Patient Read Permission"}>
                                <Fab size="small" color="primary" onClick={() => setCanPatientRead(!canPatientRead)}>
                                    {canPatientRead ? <VisibilityIcon/> : <VisibilityOffIcon/>}
                                </Fab>
                            </Tooltip>
                            <Tooltip title={editingNoteId !== null ? 'Update Note' : 'Add Note'}>
                                <Fab size="small" color="primary" onClick={handleSaveNote}>
                                    {editingNoteId !== null ? <SaveIcon/> : <NoteAddIcon/>}
                                </Fab>
                            </Tooltip>
                            <Tooltip title="Cancel">
                                <Fab size="small" color="primary" onClick={handleCancelEdit}>
                                    <CancelIcon/>
                                </Fab>
                            </Tooltip>
                        </div>
                    </div>
                )}
                <div>
                    {!showEditor && notes?.map(note => (
                        <NoteItem
                            key={note.id}
                            note={note}
                            updateNote={updateNote}
                            handleEditNote={handleEditNote}
                            handleDeleteNote={handleDeleteNote}/>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
};

export default NotesCard;