import {
  List,
  Datagrid,
  TextField,
  Edit,
  Create,
  SimpleForm,
  TextInput,
  NumberInput,
  ImageField,
  ImageInput,
  SelectInput,
  required,
  number,
} from 'react-admin';

const categoryChoices = [
  { id: 'snack', name: 'Snack' },
  { id: 'activity', name: 'Activity' },
];

const difficultyChoices = [
  { id: 1, name: 'Easy' },
  { id: 2, name: 'Medium' },
  { id: 3, name: 'Hard' },
];

export const ActivityList = () => (
  <List>
    <Datagrid rowClick="edit">
      <TextField source="id" />
      <TextField source="name" />
      <TextField source="description" />
      <TextField source="category" />
      <TextField source="difficulty" />
      <ImageField source="image_url" />
      <NumberField source="points" />
      <TextField source="stage" />
    </Datagrid>
  </List>
);

export const ActivityEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="name" validate={required()} />
      <TextInput source="description" multiline rows={3} validate={required()} />
      <SelectInput source="category" choices={categoryChoices} validate={required()} />
      <SelectInput source="difficulty" choices={difficultyChoices} validate={required()} />
      <NumberInput source="points" validate={[required(), number()]} />
      <TextInput source="stage" validate={required()} />
      <TextInput source="image_url" fullWidth />
      <ImageInput source="image" accept="image/*">
        <ImageField source="src" title="title" />
      </ImageInput>
    </SimpleForm>
  </Edit>
);

export const ActivityCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="name" validate={required()} />
      <TextInput source="description" multiline rows={3} validate={required()} />
      <SelectInput source="category" choices={categoryChoices} validate={required()} />
      <SelectInput source="difficulty" choices={difficultyChoices} validate={required()} />
      <NumberInput source="points" validate={[required(), number()]} />
      <TextInput source="stage" validate={required()} />
      <TextInput source="image_url" fullWidth />
      <ImageInput source="image" accept="image/*">
        <ImageField source="src" title="title" />
      </ImageInput>
    </SimpleForm>
  </Create>
);