import React, {useEffect, useRef, useState} from 'react';
import {useParams} from 'react-router-dom';
import {Alert, CircularProgress, FormControlLabel, Switch, useTheme} from '@mui/material';
import Grid from '@mui/material/Grid2';
import RoomCard from '../../cards/RoomCard.tsx';
import MapRoomCard from "../../cards/MapRoomCard.tsx";
import './DepartmentDetailPage.css';
import {useDepartmentById} from "../../../hooks/useDepartments.ts";
import {useRoomsByDepartmentId} from "../../../hooks/useRooms.ts";
import {usePatientsWithoutRoom} from "../../../hooks/usePatients.ts";
import useRoomData from '../../../hooks/useRoomsData.ts';
import {setupRoomHandlers} from "../../../handlers/PatientRoomHandlers.ts";

const DepartmentDetailPage: React.FC = () => {
    const {id} = useParams<{ id: string }>();
    const departmentId = id ? parseInt(id) : 0;
    const theme = useTheme();
    const [isMapView, setMapView] = useState(false);
    const isDragging = useRef(false);
    const startX = useRef(0);
    const scrollLeft = useRef(0);
    const hospitalPlanRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const {handleConfirmAddPatient, handleRemovePatientFromRoom, handleHelpStatusReset} = setupRoomHandlers();
    const {
        isLoading: isLoadingDepartmentById,
        isError: isErrorDepartmentById,
        department
    } = useDepartmentById(departmentId);

    const {
        isLoading: isLoadingRoomsByDepartmentId,
        isError: isErrorRoomsByDepartmentId,
        rooms: fetchedRooms
    } = useRoomsByDepartmentId(departmentId);
    const {
        isLoading: isLoadingPatientsWithoutRoom,
        isError: isErrorPatientsWithoutRoom,
        patients: noRoomPatientsData
    } = usePatientsWithoutRoom();

    const rooms = fetchedRooms || [];
    const {patients, medications, isLoading: isLoadingRoomData, isError: isErrorRoomData} = useRoomData(rooms);

    useEffect(() => {
        const updateHospitalPlanWidth = () => {
            const hospitalPlan = hospitalPlanRef.current;
            if (hospitalPlan) {
                const roomElements = hospitalPlan.querySelectorAll<HTMLDivElement>('.room');
                let maxWidth = 0;

                roomElements.forEach(room => {
                    const roomRect = room.getBoundingClientRect();
                    const hospitalPlanRect = hospitalPlan.getBoundingClientRect();
                    const roomRightEdge = roomRect.right - hospitalPlanRect.left;
                    if (roomRightEdge > maxWidth) {
                        maxWidth = roomRightEdge;
                    }
                });
                hospitalPlan.style.width = `${maxWidth + 60}px`;
            }
        };

        updateHospitalPlanWidth();
        window.addEventListener('resize', updateHospitalPlanWidth);
        return () => {
            window.removeEventListener('resize', updateHospitalPlanWidth);
        };
    }, [rooms]);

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
            const walk = (x - startX.current) * 2;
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

    if (isLoadingDepartmentById || isLoadingRoomData || isLoadingPatientsWithoutRoom || isLoadingRoomsByDepartmentId) {
        document.title = "department"
        return <CircularProgress color="info" size="6rem"/>;
    }

    if (isErrorDepartmentById || isErrorRoomData || isErrorPatientsWithoutRoom || isErrorRoomsByDepartmentId) {
        return <Alert severity="error">An error occurred while loading the data. Please try again later.</Alert>;
    }
    if (!department) {
        return <Alert severity="error">An error occurred no department id provided. If you think this is not right
            contact administrators.</Alert>;
    }
    document.title = department.name + " department"

    return (
        <div className={"main-content-dep"}>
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
                    <div ref={hospitalPlanRef} style={{backgroundColor: theme.palette.primary.dark}}
                         className="hospital-plan">
                        {rooms.map((room) => (
                            <MapRoomCard key={room.id} room={room} patient={patients[room.id]}
                                         medications={medications[room.id]} patients={noRoomPatientsData}
                                         className="room" handleConfirmAddPatient={handleConfirmAddPatient}
                                         handleRemovePatientFromRoom={handleRemovePatientFromRoom}
                                         handleHelpStatusReset={handleHelpStatusReset}
                            />
                        ))}
                    </div>
                </div>
            ) : (
                <Grid container spacing={{xs: 1, sm: 2, md: 3}} columns={{xs: 2, sm: 8, md: 12}}
                      style={{marginTop: '20px', marginBottom: '20px'}}>
                    {rooms.map((room) => (
                        <Grid key={room.id} size={{xs: 2, sm: 4, md: 4}}>
                            <RoomCard room={room} patient={patients[room.id]} medications={medications[room.id]}
                                      patients={noRoomPatientsData} handleConfirmAddPatient={handleConfirmAddPatient}
                                      handleRemovePatientFromRoom={handleRemovePatientFromRoom}
                                      handleHelpStatusReset={handleHelpStatusReset}
                            />
                        </Grid>
                    ))}
                </Grid>
            )}
        </div>
    );
};

export default DepartmentDetailPage;