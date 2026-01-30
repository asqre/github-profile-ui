import { AppBar, Toolbar, Box, TextField, InputAdornment, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import AddIcon from '@mui/icons-material/Add';
import GitHubIcon from '@mui/icons-material/GitHub';

const Header = () => {
  return (
    <AppBar 
      position="sticky" 
      sx={{ 
        bgcolor: '#24292f',
        boxShadow: 'none',
        borderBottom: '1px solid #30363d'
      }}
    >
      <Toolbar sx={{ gap: 2 }}>
        <GitHubIcon sx={{ fontSize: 32, color: 'white' }} />
        
        <TextField
          placeholder="Search or jump to..."
          size="small"
          sx={{
            width: 300,
            '& .MuiOutlinedInput-root': {
              bgcolor: '#0d1117',
              color: 'white',
              fontSize: '14px',
              '& fieldset': {
                borderColor: '#30363d',
              },
              '&:hover fieldset': {
                borderColor: '#58a6ff',
              },
            },
            '& .MuiInputBase-input::placeholder': {
              color: '#8b949e',
              opacity: 1,
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: '#8b949e', fontSize: 20 }} />
              </InputAdornment>
            ),
          }}
        />

        <Box sx={{ flexGrow: 1 }} />

        <IconButton sx={{ color: 'white' }}>
          <NotificationsNoneIcon />
        </IconButton>
        
        <IconButton sx={{ color: 'white' }}>
          <AddIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
