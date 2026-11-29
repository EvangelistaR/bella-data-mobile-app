import { useLocalSearchParams } from 'expo-router';

import { UserForm } from '@/components/user-form';

export default function EditUserScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <UserForm userId={id} />;
}
