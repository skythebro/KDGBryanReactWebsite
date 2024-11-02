import React, {useCallback, useContext, useEffect, useRef, useState} from 'react';
import {useParams} from 'react-router-dom';
import {Alert, CircularProgress, FormControlLabel, Switch, useTheme} from '@mui/material';
import Grid from '@mui/material/Grid2';
import RoomCard from './RoomCard';
import MapRoomCard from "./MapRoomCard.tsx";
import {Department} from '../../model/Department.ts';
import {Room} from '../../model/Room.ts';
import {Patient} from '../../model/Patient.ts';
import {Medication} from '../../model/Medication.ts';
import DataContext from "../../context/DataContext.tsx";
import './DepartmentDetail.css';
//todo: during loading before fetching need to add a loading spinner
const DepartmentDetail: React.FC = () => {
    const {id} = useParams<{ id: string }>();
    const theme = useTheme();
    const dataContext = useContext(DataContext);
    const [isMapView, setMapView] = useState(false);
    const [department, setDepartment] = useState<Department | null>(null);
    const [rooms, setRooms] = useState<Room[]>([]);
    const [patients, setPatients] = useState<{ [key: number]: Patient | null }>({});
    const [noRoomPatients, setNoRoomPatients] = useState<Patient[]>([]);
    const [medications, setMedications] = useState<{ [key: number]: Medication[] }>({});
    const [loading, setLoading] = useState(true);
    const [firstLoad, setFirstLoad] = useState(true);
    const pollingRef = useRef<number | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const isDragging = useRef(false);
    const startX = useRef(0);
    const scrollLeft = useRef(0);

    const fetchDepartmentAndRooms = async () => {
        if (dataContext && id) {
            setLoading(true);
            const departmentData = await dataContext.fetchDepartmentById(parseInt(id));
            setDepartment(departmentData);
            const roomsData = await dataContext.fetchRoomsByDepartmentId(parseInt(id));
            setRooms(roomsData);
            const noRoomPatientsData = await dataContext.fetchPatientsWithoutRoom();
            setNoRoomPatients(noRoomPatientsData);

            const patientsData: { [key: number]: Patient | null } = {};
            const medicationsData: { [key: number]: Medication[] } = {};
            for (const room of roomsData) {
                if (room.patientId) {
                    const patient = await dataContext.fetchPatientById(room.patientId);
                    patientsData[room.id] = patient;
                    medicationsData[room.id] = await dataContext.fetchMedicationsByPatientId(patient.id);
                } else {
                    patientsData[room.id] = null;
                    medicationsData[room.id] = [];
                }
            }

            setPatients(patientsData);
            setMedications(medicationsData);
            setLoading(false);
            setFirstLoad(false);
        }
    };

    const memoizedFetchDepartmentAndRooms = useCallback(fetchDepartmentAndRooms, [dataContext, id]);

    const refreshData = () => {
        memoizedFetchDepartmentAndRooms();
    };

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

    useEffect(() => {
        if (!isMapView) return;

        const container = containerRef.current;

        if (!container) return;
        const handleMouseDown = (e: MouseEvent) => {
            isDragging.current = true;
            startX.current = e.pageX - container.offsetLeft;
            scrollLeft.current = container.scrollLeft;
            container.classList.add('no-select');
        };

        const handleMouseLeave = () => {
            isDragging.current = false;
            container.classList.remove('no-select');
        };

        const handleMouseUp = () => {
            isDragging.current = false;
            container.classList.remove('no-select');
        };

        const handleMouseMove = (e: MouseEvent) => {
            if (!isDragging.current) return;
            e.preventDefault();
            const x = e.pageX - container.offsetLeft;
            const walk = (x - startX.current) * 2; // Scroll-fast
            container.scrollLeft = scrollLeft.current - walk;
        };

        container.addEventListener('mousedown', handleMouseDown);
        container.addEventListener('mouseleave', handleMouseLeave);
        container.addEventListener('mouseup', handleMouseUp);
        container.addEventListener('mousemove', handleMouseMove);

        return () => {
            container.removeEventListener('mousedown', handleMouseDown);
            container.removeEventListener('mouseleave', handleMouseLeave);
            container.removeEventListener('mouseup', handleMouseUp);
            container.removeEventListener('mousemove', handleMouseMove);
        };
    }, [isMapView]);

    if (firstLoad && loading) {
        return <CircularProgress color="info" size="6rem"/>;
    }

    if (id) {
        if (!department) {
            return <Alert severity="error">An error occurred no department id provided. If you think this is not right
                contact administrators.</Alert>;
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
                    <div className="hospital-plan-container" ref={containerRef}>
                        <div style={{backgroundColor: theme.palette.primary.dark}} className="hospital-plan">
                            {rooms.map((room) => (
                                <MapRoomCard key={room.id} room={room} patient={patients[room.id]}
                                             medications={medications[room.id]} patients={noRoomPatients}
                                             refreshData={refreshData}
                                             className="room"/>
                            ))}
                        </div>
                    </div>
                ) : (
                    <Grid container spacing={{xs: 2, md: 3}} columns={{xs: 4, sm: 8, md: 12}}
                          style={{marginTop: '20px', marginBottom: '20px'}}>
                        {rooms.map((room) => (
                            <Grid key={room.id} size={{xs: 2, sm: 4, md: 4}}>
                                <RoomCard room={room} patient={patients[room.id]} medications={medications[room.id]}
                                          refreshData={refreshData}
                                          patients={noRoomPatients}/>
                            </Grid>
                        ))}
                    </Grid>
                )}
            </div>
        );
    } else {
        return <Alert severity="error">An error occurred no department id provided. If
            you think this is not
            right contact administrators.</Alert>;

    }
};

export default DepartmentDetail;