import React, {useCallback, useContext, useEffect, useRef, useState} from 'react';
import {useParams} from 'react-router-dom';
import {Alert, CircularProgress, FormControlLabel, Switch, useTheme} from '@mui/material';
import Grid from '@mui/material/Grid2';
import RoomCard from './RoomCard';
import MapRoom from "./MapRoom.tsx";
import {Department} from '../../model/Department.ts';
import {Room} from '../../model/Room.ts';
import {Patient} from '../../model/Patient.ts';
import DataContext from "../../context/DataContext.tsx";
import './DepartmentDetail.css'; // Import the CSS file

const DepartmentDetail: React.FC = () => {
    const {id} = useParams<{ id: string }>();
    const theme = useTheme();
    const dataContext = useContext(DataContext);
    const [isMapView, setMapView] = useState(false);
    const [department, setDepartment] = useState<Department | null>(null);
    const [rooms, setRooms] = useState<Room[]>([]);
    const [patients, setPatients] = useState<{ [key: number]: Patient | null }>({});
    const pollingRef = useRef<number | null>(null);

    const fetchDepartmentAndRooms = async () => {
        if (dataContext && id) {
            const departmentData = await dataContext.fetchDepartmentById(parseInt(id));
            setDepartment(departmentData);
            const roomsData = await dataContext.fetchRoomsByDepartmentId(parseInt(id));
            setRooms(roomsData);

            const patientsData: { [key: number]: Patient | null } = {};
            for (const room of roomsData) {
                if (room.patientId) {
                    patientsData[room.id] = await dataContext.fetchPatientById(room.patientId);
                } else {
                    patientsData[room.id] = null;
                }
            }
            setPatients(patientsData);
        }
    };

    const memoizedFetchDepartmentAndRooms = useCallback(fetchDepartmentAndRooms, [dataContext, id]);

    useEffect(() => {
        if (dataContext) {
            const startPolling = () => {
                if (pollingRef.current === null) { // Only start polling if it hasn't started yet
                    pollingRef.current = window.setInterval(() => {
                        memoizedFetchDepartmentAndRooms();
                    }, 30000); // Poll every 30 seconds
                }
            };

            memoizedFetchDepartmentAndRooms();
            startPolling();

            return () => {
                if (pollingRef.current !== null) {
                    clearInterval(pollingRef.current);
                    pollingRef.current = null;
                }
            };
        }
    }, [dataContext, memoizedFetchDepartmentAndRooms, id]);

    if (id) {
        if (!department || !rooms) {
            return <CircularProgress color="secondary" size="6rem"/>;
        }

        return (
            <div>
                <h1>Department {department.name}</h1>
                <p>{department.desc}</p>
                <div
                    style={{
                        backgroundImage: `url(${import.meta.env.VITE_PUBLIC_URL}/${department.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        width: '100%',
                        height: '400px',
                    }}
                />
                <FormControlLabel
                    control={<Switch checked={isMapView} onChange={() => setMapView(!isMapView)}/>}
                    label="Map View"
                />
                {isMapView ? (
                    <div style={{backgroundColor: theme.palette.primary.dark}} className="hospital-plan">
                        {rooms.map((room) => (
                            <MapRoom key={room.id} room={room} patient={patients[room.id]} className="room"/>
                        ))}
                    </div>
                ) : (
                    <Grid container spacing={{xs: 2, md: 3}} columns={{xs: 4, sm: 8, md: 12}}
                          style={{marginTop: '20px', marginBottom: '20px'}}>
                        {rooms.map((room) => (
                            <Grid key={room.id} size={{xs: 2, sm: 4, md: 4}}>
                                <RoomCard room={room} patient={patients[room.id]}/>
                            </Grid>
                        ))}
                    </Grid>
                )}
            </div>
        );
    } else {
        return <Alert severity="error">Error occurred</Alert>;
    }
};

export default DepartmentDetail;