import {
  List,
  Datagrid,
  TextField,
  Edit,
  SimpleForm,
  TextInput,
  NumberInput,
  ReferenceField,
  DateField,
} from 'react-admin';

export const StreakList = () => (
  <List>
    <Datagrid rowClick="edit">
      <TextField source="id" />
      <ReferenceField source="user_id" reference="users">
        <TextField source="username" />
      </ReferenceField>
      <NumberField source="current_streak" />
      <NumberField source="longest_streak" />
      <DateField source="last_activity_date" />
    </Datagrid>
  </List>
);

export const StreakEdit = () => (
  <Edit>
    <SimpleForm>
      <ReferenceField source="user_id" reference="users">
        <TextField source="username" />
      </ReferenceField>
      <NumberInput source="current_streak" />
      <NumberInput source="longest_streak" />
      <TextInput source="last_activity_date" />
    </SimpleForm>
  </Edit>
);