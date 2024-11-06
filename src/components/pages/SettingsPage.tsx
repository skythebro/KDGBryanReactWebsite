import React, {useEffect, useRef, useState} from 'react';
import {
    Checkbox,
    Divider,
    Fab,
    FormControl,
    FormControlLabel,
    InputLabel,
    MenuItem,
    Paper,
    Select,
    Slider,
    Tooltip,
    Typography
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SaveIcon from "@mui/icons-material/Save";
import {useUser} from '../../hooks/useUser.tsx';
import './SettingsPage.css';
import {SelectChangeEvent} from '@mui/material/Select';
import useLocalStorage from '../../hooks/useLocalStorage.ts';
import {SettingsModel} from "../../model/SettingsModel.ts";

const SettingsPage: React.FC = () => {
    const {user} = useUser();
    const [settings, setSettings] = useLocalStorage<SettingsModel>('settings', {
        warningColorClose: 'red',
        warningColorMid: 'orange',
        warningColorFar: 'green',
        medicationWarningThresholds: {
            close: 10,
            far: 60,
        },
        patientDataVisibility: {
            voornaamEnNaam: true,
            geboortedatum: false,
            geslacht: true,
            voorkeur_voeding: true,
            reden_van_opname: false,
        },
    });
    const [tempSettings, setTempSettings] = useState(settings);
    const [, setClickCount] = useState(0);
    const [funnyMode, setFunnyMode] = useState(false);
    const prevSettingsRef = useRef(settings);

    document.title = 'Settings - MedBuddy';

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const {name, checked} = event.target;
        setTempSettings((prevSettings) => ({
            ...prevSettings,
            patientDataVisibility: {
                ...prevSettings.patientDataVisibility,
                [name.split('.')[1]]: checked,
            },
        }));
    };

    const handleSelectChange = (e: SelectChangeEvent<string>) => {
        const {name, value} = e.target;
        setTempSettings((prevSettings) => ({
            ...prevSettings,
            [name]: value,
        }));
    };

    const handleSliderChange = (name: string) => (_event: Event, value: number | number[]) => {
        setTempSettings((prevSettings) => ({
            ...prevSettings,
            medicationWarningThresholds: {
                ...prevSettings.medicationWarningThresholds,
                [name]: value,
            },
        }));
    };

    const handleSave = () => {
        setSettings(tempSettings);
        alert('Settings saved!');
    };

    const handleFabClick = () => {
        setClickCount(prevCount => {
            const newCount = prevCount + 1;
            if (newCount === 10) {
                setFunnyMode(true);
            } else if (newCount > 10) {
                setFunnyMode(false);
                return 0;
            }
            return newCount;
        });
    };

    useEffect(() => {
        if (JSON.stringify(prevSettingsRef.current) !== JSON.stringify(settings)) {
            setTempSettings(settings);
            prevSettingsRef.current = settings;
        }
    }, [settings]);

    if (!user) {
        return <Typography color="error" variant="h6">You need to be logged in to access this page!</Typography>;
    }

    if ((user.role !== 'nurse' && user.role !== 'doctor')) {
        return <Typography color="error" variant="h6">You do not have access to this page!</Typography>;
    }

    return (
        <div className={"settings-container"}
             style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '90vh'}}>
            <Paper elevation={3} style={{padding: '20px', maxWidth: '600px', width: '100%', position: 'relative'}}>
                <Typography variant="h4" gutterBottom>Settings - MedBuddy</Typography>
                <Tooltip title={"This button does nothing..."}>
                    <Fab
                        size={'small'}
                        color="primary"
                        aria-label="add"
                        onClick={handleFabClick}
                        style={{
                            position: 'absolute', top: '10px', right: '10px',
                            width: '5px',
                            height: '5px',
                            minHeight: '5px',
                            minWidth: '5px',
                        }}
                    >
                        <AddIcon style={{fontSize: '8px'}}/>
                    </Fab>
                </Tooltip>
                <Divider/>
                <div style={{marginTop: '20px'}}>
                    <Typography style={{marginBottom: '5px'}} variant="h6">Medication Warning Colors</Typography>
                    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '20px'}}>
                        <FormControl style={{width: '30%'}}>
                            <InputLabel sx={{
                                color: tempSettings.warningColorClose,
                                '&.Mui-focused': {color: tempSettings.warningColorClose}
                            }}>
                                Close Warning Color
                            </InputLabel>
                            <Select
                                name="warningColorClose"
                                value={tempSettings.warningColorClose}
                                onChange={handleSelectChange}
                                variant="outlined"
                                label="Close Warning Color"
                                sx={{
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: tempSettings.warningColorClose,
                                    },
                                    '&:hover .MuiOutlinedInput-notchedOutline': {
                                        borderColor: tempSettings.warningColorClose,
                                    },
                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                        borderColor: tempSettings.warningColorClose,
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: tempSettings.warningColorClose,
                                    },
                                    '&.Mui-focused .MuiInputLabel-root': {
                                        color: tempSettings.warningColorClose,
                                    },
                                }}
                            >
                                {['red', 'orange', 'green', 'blue', 'yellow', 'purple', 'pink', 'brown', 'gray', 'black', 'white'].map((color, index, colors) => (
                                    <MenuItem key={color} value={color}
                                              style={{color: funnyMode ? colors[(index + 1) % colors.length] : color}}>
                                        {color.charAt(0).toUpperCase() + color.slice(1)}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <FormControl style={{width: '30%'}}>
                            <InputLabel sx={{
                                color: tempSettings.warningColorMid,
                                '&.Mui-focused': {color: tempSettings.warningColorMid}
                            }}>
                                Mid Warning Color
                            </InputLabel>
                            <Select
                                name="warningColorMid"
                                value={tempSettings.warningColorMid}
                                onChange={handleSelectChange}
                                variant="outlined"
                                label="Mid Warning Color"
                                sx={{
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: tempSettings.warningColorMid,
                                    },
                                    '&:hover .MuiOutlinedInput-notchedOutline': {
                                        borderColor: tempSettings.warningColorMid,
                                    },
                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                        borderColor: tempSettings.warningColorMid,
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: tempSettings.warningColorMid,
                                    },
                                    '&.Mui-focused .MuiInputLabel-root': {
                                        color: tempSettings.warningColorMid,
                                    },
                                }}
                            >
                                {['red', 'orange', 'green', 'blue', 'yellow', 'purple', 'pink', 'brown', 'gray', 'black', 'white'].map((color, index, colors) => (
                                    <MenuItem key={color} value={color}
                                              style={{color: funnyMode ? colors[(index + 1) % colors.length] : color}}>
                                        {color.charAt(0).toUpperCase() + color.slice(1)}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <FormControl style={{width: '30%'}}>
                            <InputLabel sx={{
                                color: tempSettings.warningColorFar,
                                '&.Mui-focused': {color: tempSettings.warningColorFar}
                            }}>
                                Far Warning Color
                            </InputLabel>
                            <Select
                                name="warningColorFar"
                                value={tempSettings.warningColorFar}
                                onChange={handleSelectChange}
                                variant="outlined"
                                label="Far Warning Color"
                                sx={{
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: tempSettings.warningColorFar,
                                    },
                                    '&:hover .MuiOutlinedInput-notchedOutline': {
                                        borderColor: tempSettings.warningColorFar,
                                    },
                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                        borderColor: tempSettings.warningColorFar,
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: tempSettings.warningColorFar,
                                    },
                                    '&.Mui-focused .MuiInputLabel-root': {
                                        color: tempSettings.warningColorFar,
                                    },
                                }}
                            >
                                {['red', 'orange', 'green', 'blue', 'yellow', 'purple', 'pink', 'brown', 'gray', 'black', 'white'].map((color, index, colors) => (
                                    <MenuItem key={color} value={color}
                                              style={{color: funnyMode ? colors[(index + 1) % colors.length] : color}}>
                                        {color.charAt(0).toUpperCase() + color.slice(1)}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </div>
                </div>
                <Divider/>
                <div style={{marginTop: '20px'}}>
                    <Typography style={{marginBottom: '5px'}} variant="h6">Medication Warning Thresholds in
                        minutes</Typography>
                    <Typography>Close Threshold</Typography>
                    <Slider
                        name="close"
                        value={tempSettings.medicationWarningThresholds.close}
                        onChange={handleSliderChange('close')}
                        min={0}
                        max={60}
                        valueLabelDisplay="auto"
                        sx={{
                            width: '100%',
                            height: '8px',
                            '& .MuiSlider-track': {
                                background: funnyMode ? 'linear-gradient(to right, red, orange, yellow, green, blue, indigo, violet)' : '',
                            },
                            '& .MuiSlider-thumb': {
                                backgroundColor: funnyMode ? 'grey' : '',
                            },
                        }}
                    />
                    <Typography>Far Threshold</Typography>
                    <Slider
                        name="far"
                        value={tempSettings.medicationWarningThresholds.far}
                        onChange={handleSliderChange('far')}
                        min={60}
                        max={180}
                        valueLabelDisplay="auto"
                        sx={{
                            width: '100%',
                            height: '8px',
                            '& .MuiSlider-track': {
                                background: funnyMode ? 'linear-gradient(to right, red, orange, yellow, green, blue, indigo, violet)' : '',
                            },
                            '& .MuiSlider-thumb': {
                                backgroundColor: funnyMode ? 'grey' : '',
                            },
                        }}
                    />
                </div>
                <Divider/>
                <div style={{marginTop: '20px'}}>
                    <Typography variant="h6">Patient Data Visibility</Typography>
                    <FormControlLabel
                        control={
                            <Checkbox
                                color={'default'}
                                checked={tempSettings.patientDataVisibility.voornaamEnNaam}
                                onChange={handleChange}
                                name="patientDataVisibility.voornaamEnNaam"
                                sx={{transform: funnyMode ? 'rotate(20deg)' : 'none'}}
                            />
                        }
                        label="First and Last Name"
                    />
                    <FormControlLabel
                        control={
                            <Checkbox
                                color={'default'}
                                checked={tempSettings.patientDataVisibility.geboortedatum}
                                onChange={handleChange}
                                name="patientDataVisibility.geboortedatum"
                                sx={{transform: funnyMode ? 'rotate(20deg)' : 'none'}}
                            />
                        }
                        label="Date of Birth"
                    />
                    <FormControlLabel
                        control={
                            <Checkbox
                                color={'default'}
                                checked={tempSettings.patientDataVisibility.geslacht}
                                onChange={handleChange}
                                name="patientDataVisibility.geslacht"
                                sx={{transform: funnyMode ? 'rotate(20deg)' : 'none'}}
                            />
                        }
                        label="Gender"
                    />
                    <FormControlLabel
                        control={
                            <Checkbox
                                color={'default'}
                                checked={tempSettings.patientDataVisibility.voorkeur_voeding}
                                onChange={handleChange}
                                name="patientDataVisibility.voorkeur_voeding"
                                sx={{transform: funnyMode ? 'rotate(20deg)' : 'none'}}
                            />
                        }
                        label="Food Preference"
                    />
                    <FormControlLabel
                        control={
                            <Checkbox
                                color={'default'}
                                checked={tempSettings.patientDataVisibility.reden_van_opname}
                                onChange={handleChange}
                                name="patientDataVisibility.reden_van_opname"
                                sx={{transform: funnyMode ? 'rotate(20deg)' : 'none'}}
                            />
                        }
                        label="Reason for Admission"
                    />
                </div>
                <Tooltip title="Save Settings">
                    <Fab
                        color="primary"
                        aria-label="save"
                        onClick={handleSave}
                        style={{position: 'absolute', bottom: '20px', right: '20px'}}
                    >
                        <SaveIcon/>
                    </Fab>
                </Tooltip>
            </Paper>
        </div>
    );
};

export default SettingsPage;