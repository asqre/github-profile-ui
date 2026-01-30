import { useMemo, useState, useEffect } from 'react';
import { Box, Typography, useTheme, useMediaQuery } from '@mui/material';
import ReactECharts from 'echarts-for-react';
import { generateContributionData, formatContributionDataForECharts } from '../../utils/contributionData';

const ContributionGraph = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const [chartKey, setChartKey] = useState(0);

  const contributionData = useMemo(() => generateContributionData(), []);
  const formattedData = useMemo(() => formatContributionDataForECharts(contributionData), [contributionData]);

  useEffect(() => {
    const handleResize = () => {
      setChartKey(prev => prev + 1);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getResponsiveConfig = () => {
    if (isMobile) {
      return {
        height: '140px',
        cellSize: [10, 10],
        left: 25,
        right: 10,
        top: 35,
        fontSize: 9,
        dayLabelShow: true,
      };
    } else if (isTablet) {
      return {
        height: '170px',
        cellSize: [12, 12],
        left: 35,
        right: 15,
        top: 45,
        fontSize: 10,
        dayLabelShow: true,
      };
    } else {
      return {
        height: '200px',
        cellSize: [14, 14],
        left: 45,
        right: 20,
        top: 50,
        fontSize: 11,
        dayLabelShow: true,
      };
    }
  };

  const config = getResponsiveConfig();

  const option = {
    tooltip: {
      position: 'top',
      formatter: (params: any) => {
        return `${params.data[0]}<br/>${params.data[1]} contributions`;
      },
    },
    visualMap: {
      min: 0,
      max: 15,
      show: false,
      inRange: {
        color: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
      },
    },
    calendar: {
      top: config.top,
      left: config.left,
      right: config.right,
      bottom: 20,
      cellSize: config.cellSize,
      range: [
        new Date(new Date().setFullYear(new Date().getFullYear() - 1)).toISOString().split('T')[0],
        new Date().toISOString().split('T')[0],
      ],
      itemStyle: {
        borderWidth: isMobile ? 1.5 : 2,
        borderColor: '#fff',
        borderRadius: 2,
      },
      yearLabel: { show: false },
      dayLabel: {
        show: config.dayLabelShow,
        firstDay: 0,
        nameMap: isMobile ? ['S', 'M', 'T', 'W', 'T', 'F', 'S'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        fontSize: config.fontSize,
        color: '#656d76',
        margin: 8,
      },
      monthLabel: {
        fontSize: config.fontSize,
        color: '#656d76',
        margin: 10,
      },
      splitLine: {
        show: false,
      },
    },
    series: [
      {
        type: 'heatmap',
        coordinateSystem: 'calendar',
        data: formattedData,
      },
    ],
  };

  const totalContributions = contributionData.reduce((sum, day) => sum + day.count, 0);

  return (
    <Box sx={{ 
      mb: 3, 
      p: { xs: 1.5, sm: 2 }, 
      border: '1px solid #d0d7de', 
      borderRadius: 2, 
      bgcolor: 'white',
      overflow: 'hidden'
    }}>
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        mb: 2,
        flexDirection: { xs: 'column', sm: 'row' },
        gap: { xs: 1, sm: 0 }
      }}>
        <Typography variant="h6" sx={{ fontSize: { xs: '14px', sm: '16px' }, fontWeight: 600 }}>
          {totalContributions} contributions in the last year
        </Typography>
      </Box>
      
      <Box sx={{ 
        overflow: 'auto', 
        width: '100%',
        '&::-webkit-scrollbar': {
          height: '6px',
        },
        '&::-webkit-scrollbar-track': {
          background: '#f1f1f1',
          borderRadius: '3px',
        },
        '&::-webkit-scrollbar-thumb': {
          background: '#888',
          borderRadius: '3px',
        },
        '&::-webkit-scrollbar-thumb:hover': {
          background: '#555',
        },
      }}>
        <Box sx={{ minWidth: isMobile ? '600px' : 'auto' }}>
          <ReactECharts 
            key={chartKey}
            option={option} 
            style={{ height: config.height, width: '100%' }}
            opts={{ renderer: 'svg' }}
          />
        </Box>
      </Box>
      
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 1, 
        mt: 2, 
        justifyContent: 'flex-end',
        flexWrap: 'wrap'
      }}>
        <Typography variant="caption" sx={{ color: '#656d76', fontSize: { xs: '10px', sm: '12px' } }}>
          Less
        </Typography>
        {['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'].map((color, index) => (
          <Box
            key={index}
            sx={{
              width: { xs: 10, sm: 11 },
              height: { xs: 10, sm: 11 },
              bgcolor: color,
              border: '1px solid #d0d7de',
              borderRadius: '2px',
            }}
          />
        ))}
        <Typography variant="caption" sx={{ color: '#656d76', fontSize: { xs: '10px', sm: '12px' } }}>
          More
        </Typography>
      </Box>
    </Box>
  );
};

export default ContributionGraph;

