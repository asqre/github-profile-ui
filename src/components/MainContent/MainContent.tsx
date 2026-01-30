import { useState } from 'react';
import { Box, Tabs, Tab, Typography } from '@mui/material';
import ContributionGraph from '../ContributionGraph/ContributionGraph';
import RepositoryList from '../Repository/RepositoryList';
import { GitHubRepo } from '../../types/github';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

interface MainContentProps {
  repos: GitHubRepo[];
}

const MainContent = ({ repos }: MainContentProps) => {
  const [value, setValue] = useState(0);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs 
          value={value} 
          onChange={handleChange}
          sx={{
            '& .MuiTab-root': {
              textTransform: 'none',
              fontSize: '14px',
              fontWeight: 500,
              color: '#656d76',
              minHeight: 48,
            },
            '& .Mui-selected': {
              color: '#24292f',
            },
            '& .MuiTabs-indicator': {
              backgroundColor: '#fd8c73',
              height: 2,
            },
          }}
        >
          <Tab label="Overview" />
          <Tab label="Repositories" />
          <Tab label="Projects" />
          <Tab label="Packages" />
        </Tabs>
      </Box>

      <TabPanel value={value} index={0}>
        <ContributionGraph />
        <RepositoryList repos={repos} />
      </TabPanel>

      <TabPanel value={value} index={1}>
        <Typography variant="body2" sx={{ color: '#656d76' }}>
          Repositories tab content (not implemented as per requirements)
        </Typography>
      </TabPanel>

      <TabPanel value={value} index={2}>
        <Typography variant="body2" sx={{ color: '#656d76' }}>
          Projects tab content (not implemented as per requirements)
        </Typography>
      </TabPanel>

      <TabPanel value={value} index={3}>
        <Typography variant="body2" sx={{ color: '#656d76' }}>
          Packages tab content (not implemented as per requirements)
        </Typography>
      </TabPanel>
    </Box>
  );
};

export default MainContent;
