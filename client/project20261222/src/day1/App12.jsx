import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

function App() {
    return <>
        <Stack spacing={2} direction="row">
            <Button variant="text">Text</Button>
            <Button variant="contained">Contained</Button>
            <Button variant="outlined" color='error'>Outlined</Button>
        </Stack>
    </>
}

export default App;