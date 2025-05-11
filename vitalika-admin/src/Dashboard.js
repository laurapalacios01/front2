import { Card, CardContent, CardHeader, Box } from '@mui/material';
import { Title } from 'react-admin';

const Dashboard = () => (
  <Card>
    <Title title="Vitalika Admin Panel" />
    <CardHeader 
      title="Welcome to Vitalika Admin" 
      sx={{ 
        color: '#4771b7',
        '& .MuiCardHeader-title': {
          fontSize: '2rem',
          fontWeight: 600,
        }
      }}
    />
    <CardContent>
      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: 3,
        p: 2 
      }}>
        <Card elevation={2}>
          <CardContent sx={{ bgcolor: 'primary.light', borderRadius: 2 }}>
            <h3 style={{ color: '#4771b7', fontWeight: 600, margin: '0 0 8px 0' }}>Users</h3>
            <p style={{ margin: 0, color: '#666' }}>Manage user accounts and permissions</p>
          </CardContent>
        </Card>

        <Card elevation={2}>
          <CardContent sx={{ bgcolor: 'secondary.light', borderRadius: 2 }}>
            <h3 style={{ color: '#d46294', fontWeight: 600, margin: '0 0 8px 0' }}>Activities</h3>
            <p style={{ margin: 0, color: '#666' }}>Manage snacks and activities</p>
          </CardContent>
        </Card>

        <Card elevation={2}>
          <CardContent sx={{ bgcolor: 'success.light', borderRadius: 2 }}>
            <h3 style={{ color: '#66ca95', fontWeight: 600, margin: '0 0 8px 0' }}>Store</h3>
            <p style={{ margin: 0, color: '#666' }}>Manage store items and products</p>
          </CardContent>
        </Card>

        <Card elevation={2}>
          <CardContent sx={{ bgcolor: 'primary.light', borderRadius: 2 }}>
            <h3 style={{ color: '#4771b7', fontWeight: 600, margin: '0 0 8px 0' }}>Streaks</h3>
            <p style={{ margin: 0, color: '#666' }}>Monitor user streaks and progress</p>
          </CardContent>
        </Card>
      </Box>
    </CardContent>
  </Card>
);

export default Dashboard;