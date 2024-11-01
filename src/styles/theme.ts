import {createTheme} from '@mui/material/styles';

export const lightTheme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#ffffff',
            light: '#b8b8b8',
            dark: '#cccccc',
        },
        background: {
            default: '#f2f2f2',
            paper: '#ffffff',
        },
    },
});
export const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#171717',
            light: '#5c5c5c',
            dark: '#191919',
        },
        background: {
            default: '#373737',
        },
    },
});