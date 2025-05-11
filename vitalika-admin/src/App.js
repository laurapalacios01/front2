import { Admin, Resource } from 'react-admin';
import { supabaseDataProvider } from './dataProvider';
import { UserList, UserEdit, UserCreate } from './resources/users';
import { ActivityList, ActivityEdit, ActivityCreate } from './resources/activities';
import { StoreItemList, StoreItemEdit, StoreItemCreate } from './resources/store';
import { StreakList, StreakEdit } from './resources/streaks';
import Dashboard from './Dashboard';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#4771b7', // Blue from your app
    },
    secondary: {
      main: '#d46294', // Pink from your app
    },
    success: {
      main: '#66ca95', // Green from your app
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      color: '#4771b7',
      fontWeight: 700,
    },
    h2: {
      color: '#4771b7',
      fontWeight: 600,
    },
    h3: {
      color: '#4771b7',
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: 'none',
          padding: '8px 16px',
        },
        contained: {
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        },
      },
    },
  },
});

function App() {
  return (
    <Admin 
      dashboard={Dashboard}
      dataProvider={supabaseDataProvider}
      theme={theme}
    >
      <Resource 
        name="users" 
        list={UserList} 
        edit={UserEdit} 
        create={UserCreate} 
      />
      <Resource 
        name="activities" 
        list={ActivityList} 
        edit={ActivityEdit} 
        create={ActivityCreate} 
      />
      <Resource 
        name="store_items" 
        list={StoreItemList} 
        edit={StoreItemEdit} 
        create={StoreItemCreate} 
      />
      <Resource 
        name="streaks" 
        list={StreakList} 
        edit={StreakEdit} 
      />
    </Admin>
  );
}

export default App;