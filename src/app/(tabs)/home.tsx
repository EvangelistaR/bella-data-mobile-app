import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  Avatar,
  EmptyState,
  FilterChip,
  IconButton,
  SearchField,
  UserCard,
  ProfileMenu,
  UserMenu,
  initialsOf,
} from '@/components/ui';
import { MaxContentWidth } from '@/constants/theme';
import { deleteUser, getSessionUser, listUsers, signOut, type User } from '@/lib/users';
import { colors, radius, space, typography } from '@/theme/tokens';

type Filter = 'all' | 'administrator' | 'professional' | 'reception';

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'administrator', label: 'Administradores' },
  { value: 'professional', label: 'Profissionais' },
  { value: 'reception', label: 'Recepção' },
];

function normalize(value: string) {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();
}

/** Users list — Figma "Aplicação · Usuários" (BellaData · Padrões). */
export default function UsersScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [menuUser, setMenuUser] = useState<User | null>(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  // Reload on focus so users created/edited/deleted on other screens show up.
  useFocusEffect(
    useCallback(() => {
      let active = true;
      (async () => {
        const session = await getSessionUser();
        if (!active) return;
        if (!session) {
          router.replace('/');
          return;
        }
        const all = await listUsers();
        if (!active) return;
        setCurrentUser(session);
        setUsers(all);
      })();
      return () => {
        active = false;
      };
    }, [router]),
  );

  async function handleDelete() {
    if (!menuUser) return;
    await deleteUser(menuUser.id);
    setMenuUser(null);
    setUsers(await listUsers());
  }

  async function handleSignOut() {
    await signOut();
    router.replace('/');
  }

  if (!currentUser) return <View style={styles.screen} />;

  const isAdmin = currentUser.profile === 'administrator';
  const term = normalize(query.trim());
  const visible = users.filter(
    (user) =>
      (filter === 'all' || user.profile === filter) &&
      (!term || normalize(user.name).includes(term) || normalize(user.email).includes(term)),
  );

  const header = (
    <View>
      <View style={[styles.header, { paddingTop: insets.top + space[24] }]}>
        <View style={styles.headerInner}>
          <View style={styles.brandRow}>
            <Text style={styles.brand}>BellaData</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Menu da conta de ${currentUser.name}`}
              onPress={() => setProfileMenuOpen(true)}>
              <Avatar
                initials={initialsOf(currentUser.name)}
                tone={currentUser.tone}
                presence="online"
              />
            </Pressable>
          </View>
          <View style={styles.titleRow}>
            <View style={styles.titleBlock}>
              <Text style={styles.eyebrow}>SUA EQUIPE</Text>
              <Text accessibilityRole="header" style={styles.title}>
                Usuários
              </Text>
              <Text style={styles.plan}>{users.length} acessos no plano Team</Text>
            </View>
            {currentUser.profile === 'administrator' ? (
              <IconButton action="add" accessibilityLabel="Novo usuário" onPress={() => router.push('/new-user')} />
            ) : null}
          </View>
        </View>
      </View>

      <View style={styles.controls}>
        <SearchField value={query} onChangeText={setQuery} />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          style={styles.filters}
          contentContainerStyle={styles.filtersContent}>
          {FILTERS.map(({ value, label }) => (
            <FilterChip
              key={value}
              label={label}
              active={filter === value}
              onPress={() => setFilter(value)}
            />
          ))}
        </ScrollView>
      </View>
    </View>
  );

  return (
    <View style={styles.screen}>
      <FlatList
        data={visible}
        keyExtractor={(user) => user.id}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <View style={styles.row}>
            <EmptyState />
          </View>
        }
        ItemSeparatorComponent={() => <View style={{ height: space[16] }} />}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <View style={styles.row}>
            <UserCard
              name={item.name}
              email={item.email}
              profile={item.profile}
              tone={item.tone}
              presence={item.id === currentUser.id ? 'online' : 'offline'}
              onMenuPress={() => setMenuUser(item)}
            />
          </View>
        )}
      />
      <ProfileMenu
        visible={profileMenuOpen}
        userName={currentUser.name}
        onClose={() => setProfileMenuOpen(false)}
        onViewProfile={() => router.push({ pathname: '/user/[id]', params: { id: currentUser.id } })}
        onSignOut={handleSignOut}
      />
      <UserMenu
        userName={menuUser?.name ?? null}
        canEdit={isAdmin || menuUser?.id === currentUser.id}
        canDelete={isAdmin && menuUser?.id !== currentUser.id}
        onClose={() => setMenuUser(null)}
        onView={() => menuUser && router.push({ pathname: '/user/[id]', params: { id: menuUser.id } })}
        onEdit={() => menuUser && router.push({ pathname: '/user/[id]/edit', params: { id: menuUser.id } })}
        onDelete={handleDelete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.surface.canvas },
  list: { paddingBottom: space[32], gap: 0 },
  header: {
    backgroundColor: colors.action.hover,
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
    paddingHorizontal: space[24],
    paddingBottom: space[24],
    alignItems: 'center',
  },
  headerInner: { width: '100%', maxWidth: MaxContentWidth, gap: 20 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: space[12] },
  brand: { flex: 1, ...typography.headingSection, color: colors.text.onAction },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: space[12] },
  titleBlock: { flex: 1, gap: space[8] },
  eyebrow: { ...typography.labelEyebrow, color: colors.text.onAction },
  title: { ...typography.headingScreen, color: colors.text.onAction },
  plan: { ...typography.labelCaption, color: colors.text.onAction },
  controls: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: space[24] + space[4],
    paddingBottom: space[16],
    gap: space[16],
  },
  // Single row that scrolls sideways; negative margin lets chips slide to the screen edge.
  filters: { marginHorizontal: -20, flexGrow: 0 },
  filtersContent: { paddingHorizontal: 20, gap: space[4] },
  row: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: 20,
  },
});
