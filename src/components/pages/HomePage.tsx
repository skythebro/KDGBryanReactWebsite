import React, {useState} from 'react';
import {Button} from '@mui/material';
import {Carousel} from 'react-responsive-carousel';
import {useNavigate} from 'react-router-dom';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import './HomePage.css';
import {useUser} from "../../hooks/useUser.tsx";
import {usePatientByUsername, useUpdatePatientHelpStatusByUserName} from "../../hooks/usePatients.ts";

const HomePage: React.FC = () => {
    const {user} = useUser();
    const navigate = useNavigate();
    const [needsHelp, setNeedsHelp] = useState(false);
    const {mutate: updatePatientHelpStatus} = useUpdatePatientHelpStatusByUserName();
    const result = usePatientByUsername(user?.userName);

    if (user?.role == 'patient') {
        if (result) {
            const {patient, isLoading, isError} = result;

            if (!isLoading && !isError && patient) {
                if (patient.hulpNodig !== needsHelp) {
                    setNeedsHelp(patient.hulpNodig || false);
                }
            }
        }
    }
    document.title = 'Welcome to the Little River General Hospital';
    const handleClick = () => {
        navigate(`/departments`);
    };

    const handleHelpButtonClick = async () => {
        updatePatientHelpStatus({userName: user?.userName, helpNeeded: true});
    };

    return (
        <div className="homepage-container" style={{marginTop: '50px', marginBottom: '50px'}}>
            <div className={"left-div-home"} style={{flex: 1}}>
                <h1 style={{marginTop: '0'}}>Welcome{user ? `, ${user.userName}` : ''}!</h1>
                <div>
                    {user ? (
                        user.role === 'patient' ? <PatientContent/> : <GeneralContent/>
                    ) : <GuestContent/>}
                </div>
                <div>
                    {user && user.role === 'patient' ? (
                        <Button
                            variant="contained"
                            color="error"
                            onClick={handleHelpButtonClick}
                            disabled={needsHelp}
                            sx={{
                                '&.Mui-disabled': {
                                    backgroundColor: 'darkred',
                                    color: 'white',
                                },
                            }}
                        >
                            {needsHelp ? 'Help requested!' : 'I need help!'}
                        </Button>
                    ) : (
                        <Button onClick={handleClick} variant="contained" color="primary">Go to departments</Button>
                    )}
                </div>
            </div>
            <div style={{flex: 1}}>
                <Carousel className="custom-carousel" showThumbs={false} showStatus={false} autoPlay infiniteLoop
                          interval={30000}>
                    <div className="carousel-slide">
                        <img src="/images/Atrium.jpeg" alt="Hospital Atrium"/>
                    </div>
                    <div className="carousel-slide">
                        <img src="/images/Reception.jpg" alt="Hospital Reception"/>
                    </div>
                    <div className="carousel-slide">
                        <img src="/images/People.jpeg" alt="Hospital People"/>
                    </div>
                    <div className="carousel-slide">
                        <img src="/images/Inschrijving.jpeg" alt="Hospital Registration"/>
                    </div>
                    <div className="carousel-slide">
                        <img src="/images/Cute.jpg" alt="Kid getting measured by nurse"/>
                    </div>
                </Carousel>
            </div>
        </div>
    );
};

const GuestContent: React.FC = () => (
    <div>
        <p>Here are some random facts for you!</p>
        <ul>
            <li>Did you know that the human body has 206 bones?</li>
            <li>The heart beats about 100,000 times a day.</li>
            <li>Humans share 50% of their DNA with bananas.</li>
        </ul>
    </div>
);

const PatientContent: React.FC = () => (
    <div>
        <p>Please remember to</p>
        <ul>
            <li>stay hydrated and follow your dietary preferences.</li>
            <li>press the "I need help!" button if you need assistance!</li>
            <li>check your medication schedule.</li>
        </ul>
    </div>
);

const GeneralContent: React.FC = () => (
    <div>
        <p>Don't forget to</p>
        <ul>
            <li>check your patients' charts regularly.</li>
            <li>Ensure all medical records are up to date.</li>
            <li>Attend the daily briefing at 9 AM.</li>
        </ul>
    </div>
);

export default HomePage;