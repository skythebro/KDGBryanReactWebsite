import React from 'react';
import {Card, CardContent, Typography} from '@mui/material';
import {Room} from '../../model/Room.ts';

interface RoomCardProps {
    room: Room;
}

const RoomCard: React.FC<RoomCardProps> = ({room}) => {
    return (
        <Card style={{
            backgroundColor: room.patientId ? 'red' : 'green',
        }}
        >
            <CardContent>
                <Typography variant="h5">{room.name}</Typography>
                <Typography variant="body2">Type: {room.type}</Typography>
                <Typography variant="body2">Occupied: {room.patientId ? 'Yes' : 'No'}</Typography>
            </CardContent>
        </Card>
    );
};

export default RoomCard;