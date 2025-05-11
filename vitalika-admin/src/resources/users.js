import {
  List,
  Datagrid,
  TextField,
  EmailField,
  Edit,
  Create,
  SimpleForm,
  TextInput,
  DateField,
  BooleanField,
  BooleanInput,
  required,
  email,
} from 'react-admin';

export const UserList = () => (
  <List>
    <Datagrid rowClick="edit">
      <TextField source="id" />
      <EmailField source="email" />
      <TextField source="username" />
      <TextField source="full_name" />
      <DateField source="created_at" />
      <BooleanField source="is_active" />
      <BooleanField source="is_superuser" />
    </Datagrid>
  </List>
);

export const UserEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="email" validate={[required(), email()]} />
      <TextInput source="username" validate={required()} />
      <TextInput source="full_name" />
      <BooleanInput source="is_active" />
      <BooleanInput source="is_superuser" />
    </SimpleForm>
  </Edit>
);

export const UserCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="email" validate={[required(), email()]} />
      <TextInput source="username" validate={required()} />
      <TextInput source="full_name" />
      <TextInput source="password" type="password" validate={required()} />
      <BooleanInput source="is_active" defaultValue={true} />
      <BooleanInput source="is_superuser" defaultValue={false} />
    </SimpleForm>
  </Create>
);