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

    const handleClick = () => {
        navigate(`/departments`);
    };

    const handleHelpButtonClick = async () => {
        updatePatientHelpStatus({userName: user?.userName, helpNeeded: true});
    };

    return (
        <div className="homepage-container" style={{marginTop: '50px', marginBottom: '50px'}}>
            <div style={{flex: 1, marginRight: '200px'}}>
                <h1 style={{marginTop: '0'}}>Welcome{user ? `, ${user.userName}` : ''}!</h1>
                <div>
                    {user ? (
                        user.role === 'patient' ? <PatientContent/> : <GeneralContent/>
                    ) : <GuestContent/>}
                </div>
                <div style={{marginTop: '20px', marginLeft: '20px'}}>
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
                    <div>
                        <img src="/images/Atrium.jpeg" alt="Hospital Atrium"/>
                    </div>
                    <div>
                        <img src="/images/Reception.jpg" alt="Hospital Reception"/>
                    </div>
                    <div>
                        <img src="/images/People.jpeg" alt="Hospital People"/>
                    </div>
                    <div>
                        <img src="/images/Inschrijving.jpeg" alt="Hospital Registration"/>
                    </div>
                    <div>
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
        <ul>
            <li>Press the "I need help!" button if you need assistance!</li>
            <li>Have you checked your medication schedule?</li>
            <li>Remember to stay hydrated and follow your dietary preferences.</li>
        </ul>
    </div>
);

const GeneralContent: React.FC = () => (
    <div>
        <p>Have a good day!</p>
    </div>
);

export default HomePage;