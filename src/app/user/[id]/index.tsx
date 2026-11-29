import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar, Button, IconButton, ProfileTag, initialsOf } from '@/components/ui';
import { MaxContentWidth } from '@/constants/theme';
import { getSessionUser, getUser, type User } from '@/lib/users';
import { colors, space, typography } from '@/theme/tokens';

/** User details. Shows the edit button only to administrators and to the user themselves. The password is never shown, to anyone. */
export default function UserDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [canEdit, setCanEdit] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const session = await getSessionUser();
      if (!session) {
        router.replace('/');
        return;
      }
      const found = await getUser(id);
      if (!active) return;
      if (!found) {
        router.replace('/home');
        return;
      }
      // Administrators can edit anyone; everyone else only themselves.
      setCanEdit(session.profile === 'administrator' || session.id === found.id);
      setUser(found);
    })();
    return () => {
      active = false;
    };
  }, [id, router]);

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace('/home');
  }

  if (!user) return <SafeAreaView style={styles.safeArea} />;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.content}>
          <IconButton action="back" onPress={goBack} />
          <View style={styles.identity}>
            <Avatar initials={initialsOf(user.name)} tone={user.tone} />
            <Text accessibilityRole="header" style={styles.title}>
              {user.name}
            </Text>
            <ProfileTag profile={user.profile} />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>E-mail</Text>
            <Text style={styles.value}>{user.email}</Text>
          </View>
          {canEdit ? (
            <Button
              label="Editar perfil"
              icon="edit"
              onPress={() => router.push({ pathname: '/user/[id]/edit', params: { id: user.id } })}
              style={styles.edit}
            />
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.surface.canvas },
  scroll: { flexGrow: 1, alignItems: 'center' },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth / 2,
    paddingHorizontal: space[24],
    paddingVertical: space[24],
    gap: space[24],
    alignItems: 'flex-start',
  },
  identity: { gap: space[12], alignItems: 'flex-start' },
  title: { ...typography.headingScreen, color: colors.text.heading },
  edit: { alignSelf: 'stretch' },
  field: { gap: space[4] },
  label: { ...typography.labelField, color: colors.text.secondary },
  value: { ...typography.bodyDefault, color: colors.text.primary },
});
