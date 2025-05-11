import { Card, CardContent, CardHeader } from '@mui/material';
import { Title } from 'react-admin';

const Dashboard = () => (
  <Card>
    <Title title="Vitalika Admin Panel" />
    <CardHeader title="Welcome to Vitalika Admin" />
    <CardContent>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-primary font-bold">Users</h3>
          <p>Manage user accounts and permissions</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-primary font-bold">Activities</h3>
          <p>Manage snacks and activities</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-primary font-bold">Store</h3>
          <p>Manage store items and products</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-primary font-bold">Streaks</h3>
          <p>Monitor user streaks and progress</p>
        </div>
      </div>
    </CardContent>
  </Card>
);

export default Dashboard