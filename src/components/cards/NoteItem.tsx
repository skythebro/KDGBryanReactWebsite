import React, {useState} from 'react';
import {Collapse, Fab, IconButton, Tooltip, Typography} from '@mui/material';
import DOMPurify from 'dompurify';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import {Note} from "../../model/Note.ts";
import {useUser} from "../../hooks/useUser.tsx";

const NoteItem: React.FC<{
    note: Note,
    updateNote: Function,
    handleEditNote: Function,
    handleDeleteNote: Function
}> = ({note, updateNote, handleEditNote, handleDeleteNote}) => {
    const [isOpen, setIsOpen] = useState(false);
    const {user} = useUser();

    const toggleOpen = () => {
        setIsOpen(!isOpen);
    };

    const canEdit = user && (user.role === 'nurse' || user.role === 'doctor');
    const canRead = user && (user.role === 'nurse' || user.role === 'doctor' || note.canPatientRead);
    if (!canRead) {
        return null;
    }

    return (
        <div key={note.id} style={{
            margin: '20px 0',
            padding: '10px',
            border: '1px solid #ccc',
            display: 'flex',
            alignItems: 'flex-start'
        }}>
            <div style={{flex: 1}}>
                <div style={{display: 'flex', alignItems: 'center'}}>
                    <IconButton onClick={toggleOpen}>
                        {isOpen ? <ExpandLessIcon/> : <ExpandMoreIcon/>}
                    </IconButton>
                    <Typography variant="body2" style={{marginLeft: '10px'}}>
                        {isOpen ? '' : 'Open to view note details'}
                    </Typography>
                </div>
                <Collapse in={isOpen}>
                    <div style={{
                        padding: '5px',
                        maxHeight: '200px',
                        overflowY: 'auto',
                        wordBreak: 'break-word',
                        overflowWrap: 'break-word',
                        whiteSpace: 'pre-wrap'
                    }}>
                        <div dangerouslySetInnerHTML={{__html: DOMPurify.sanitize(note.content)}}
                             style={{margin: '0'}}/>
                    </div>
                </Collapse>
            </div>
            {canEdit && (
                <Collapse in={isOpen}>
                    <div style={{display: 'flex', flexDirection: 'column', gap: '10px', marginLeft: '10px'}}>
                        <Tooltip
                            title={note.canPatientRead ? 'Patient can read this note' : 'Patient cannot read this note'}>
                            <Fab
                                size="small"
                                color="primary"
                                onClick={() => updateNote({
                                    id: note.id,
                                    content: note.content,
                                    canPatientRead: !note.canPatientRead,
                                    patientId: note.patientId
                                })}
                            >
                                {note.canPatientRead ? <VisibilityIcon/> : <VisibilityOffIcon/>}
                            </Fab>
                        </Tooltip>
                        <Tooltip title="Edit Note">
                            <Fab size="small" color="primary" onClick={() => handleEditNote(note)}>
                                <EditIcon/>
                            </Fab>
                        </Tooltip>
                        <Tooltip title="Delete Note">
                            <Fab size="small" color="error" onClick={() => handleDeleteNote(note.id)}>
                                <DeleteIcon/>
                            </Fab>
                        </Tooltip>
                    </div>
                </Collapse>
            )}
        </div>
    );
};

export default NoteItem;