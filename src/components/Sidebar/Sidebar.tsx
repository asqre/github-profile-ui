import { Box, Avatar, Typography, Chip, CircularProgress, Alert } from '@mui/material';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined';
import LinkOutlinedIcon from '@mui/icons-material/LinkOutlined';
import { GitHubUser } from '../../types/github';

interface SidebarProps {
  user: GitHubUser | null;
  loading: boolean;
  error: string | null;
}

const Sidebar = ({ user, loading, error }: SidebarProps) => {
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 2 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  if (!user) return null;

  return (
    <Box sx={{ p: 3 }}>
      <Avatar
        src={user.avatar_url}
        alt={user.name}
        sx={{ width: 260, height: 260, mb: 2, border: '1px solid #d0d7de' }}
      />

      <Typography variant="h5" sx={{ fontWeight: 600, mb: 0.5 }}>
        {user.name}
      </Typography>

      <Typography variant="h6" sx={{ color: '#656d76', fontSize: '20px', fontWeight: 300, mb: 2 }}>
        {user.login}
      </Typography>

      {user.bio && (
        <Typography variant="body2" sx={{ mb: 2, color: '#24292f' }}>
          {user.bio}
        </Typography>
      )}

      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {user.followers}
          </Typography>
          <Typography variant="body2" sx={{ color: '#656d76' }}>
            followers
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: '#656d76' }}>·</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {user.following}
          </Typography>
          <Typography variant="body2" sx={{ color: '#656d76' }}>
            following
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        {user.company && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <BusinessOutlinedIcon sx={{ fontSize: 16, color: '#656d76' }} />
            <Typography variant="body2">{user.company}</Typography>
          </Box>
        )}

        {user.location && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <LocationOnOutlinedIcon sx={{ fontSize: 16, color: '#656d76' }} />
            <Typography variant="body2">{user.location}</Typography>
          </Box>
        )}

        {user.blog && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <LinkOutlinedIcon sx={{ fontSize: 16, color: '#656d76' }} />
            <Typography 
              variant="body2" 
              component="a" 
              href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
              target="_blank"
              sx={{ color: '#0969da', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
            >
              {user.blog}
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default Sidebar;
