import React from 'react';
import {Card, CardContent, Typography} from '@mui/material';
import {Room} from '../../model/Room.ts';

interface MapRoomProps {
    room: Room;
    className?: string;

}

const MapRoom: React.FC<MapRoomProps> = ({room, className}) => {
    const {x, y, width, height} = room.coordinates;

    return (
        <Card className={className}
              style={{
                  position: 'absolute',
                  left: `${x}px`,
                  top: `${y}px`,
                  width: `${width}px`,
                  height: `${height}px`,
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

export default MapRoom;