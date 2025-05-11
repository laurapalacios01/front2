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
      main: '#FF6B6B',
    },
    secondary: {
      main: '#4ECDC4',
    },
    background: {
      default: '#F7F7F7',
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