import React, {useContext, useEffect, useRef, useState} from 'react';
import {useParams} from 'react-router-dom';
import {Alert, CircularProgress, FormControlLabel, Switch, useTheme} from '@mui/material';
import Grid from '@mui/material/Grid2';
import RoomCard from './RoomCard';
import MapRoom from "./MapRoom.tsx";
import DataContext from "../../context/DataContext.tsx";
import './DepartmentDetail.css'; // Import the CSS file

const DepartmentDetail: React.FC = () => {
    const {id} = useParams<{ id: string }>();
    const theme = useTheme();
    const dataContext = useContext(DataContext);
    const [isMapView, setMapView] = useState(false);
    const pollingRef = useRef<number | null>(null);

    useEffect(() => {
        if (dataContext) {
            const startPolling = () => {
                pollingRef.current = setInterval(() => {
                    dataContext.triggerFetch();
                }, 30000); // Poll every 30 seconds
            };
            startPolling();

            return () => {
                if (pollingRef.current !== null) {
                    clearInterval(pollingRef.current);
                }
            };
        }
    }, [dataContext]);

    if (!dataContext) {
        return <CircularProgress color="secondary" size="6rem"/>;
    }

    if (id) {
        const {departments, rooms} = dataContext;
        if (!departments || !rooms) {
            return <CircularProgress color="secondary" size="6rem"/>;
        }

        const department = departments.find((dept) => dept.id === parseInt(id));
        const departmentRooms = rooms.filter((room) => room.departmentId === parseInt(id));

        return (
            <div>
                <h1>Department {department?.name}</h1>
                <p>{department?.desc}</p>
                <div
                    style={{
                        backgroundImage: `url(${import.meta.env.VITE_PUBLIC_URL}/${department?.image})`,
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
                        {departmentRooms?.map((room) => (
                            <MapRoom key={room.id} room={room} className="room"/>
                        ))}
                    </div>
                ) : (
                    <Grid container spacing={{xs: 2, md: 3}} columns={{xs: 4, sm: 8, md: 12}}
                          style={{marginTop: '20px', marginBottom: '20px'}}>
                        {departmentRooms?.map((room) => (
                            <Grid key={room.id} size={{xs: 2, sm: 4, md: 4}}>
                                <RoomCard room={room}/>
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