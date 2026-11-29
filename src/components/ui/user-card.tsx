import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, elevation, radius, space, typography } from '@/theme/tokens';

import { Avatar, type AvatarPresence, type AvatarTone } from './avatar';
import { Icon } from './icon';
import { ProfileTag, type ProfileTagProfile } from './profile-tag';

/** Figma `BellaData/Cartão de usuário` — Estado: Padrão | Hover | Convite. */
export type UserCardState = 'default' | 'hover' | 'invite';

export type UserCardProps = {
  /** Figma "Nome". */
  name: string;
  /** Figma "E-mail". */
  email: string;
  /** Perfil shown in the tag. */
  profile?: ProfileTagProfile;
  /** Figma "Estado". `hover` is also applied automatically on pointer hover (web). */
  state?: UserCardState;
  initials?: string;
  tone?: AvatarTone;
  /** Avatar presence. Defaults to offline for invites and online otherwise. */
  presence?: AvatarPresence;
  onPress?: () => void;
  onMenuPress?: () => void;
};

export function initialsOf(name: string) {
  const parts = name.split(/\s+/).filter(Boolean);
  const letters =
    parts.length > 1 ? parts.slice(0, 2).map((part) => part[0]) : (parts[0] ?? '').slice(0, 2).split('');
  return letters.join('').toUpperCase();
}

export function UserCard({
  name,
  email,
  profile = 'administrator',
  state = 'default',
  initials = initialsOf(name),
  tone = 'lavender',
  presence,
  onPress,
  onMenuPress,
}: UserCardProps) {
  const invite = state === 'invite';
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      disabled={!onPress}
      onPress={onPress}
      style={(s) => {
        const hovered = state === 'hover' || !!(s as { hovered?: boolean }).hovered;
        return [styles.card, hovered ? styles.cardHover : styles.cardDefault];
      }}>
      <Avatar initials={initials} tone={tone} presence={presence ?? (invite ? 'offline' : 'online')} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>
        <Text style={styles.email} numberOfLines={1}>
          {email}
        </Text>
        <ProfileTag
          profile={invite ? 'professional' : profile}
          style={styles.tag}
        />
        {invite ? <Text style={styles.invite}>Convite enviado</Text> : null}
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Opções de ${name}`}
        onPress={onMenuPress}
        style={styles.menu}>
        <Icon name="more" size={20} color={colors.text.secondary} />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space[12],
    padding: space[16],
    borderRadius: radius.md,
    borderWidth: 1,
    backgroundColor: colors.surface.card,
  },
  cardDefault: { borderColor: colors.border.default },
  cardHover: { borderColor: colors.border.focus, ...elevation.card },
  info: { flex: 1, gap: space[4], minWidth: 0 },
  name: { ...typography.headingCard, color: colors.text.heading },
  email: { ...typography.labelCaption, color: colors.text.secondary },
  tag: { alignSelf: 'flex-start', height: 24, minWidth: 120 },
  invite: { ...typography.labelCaption, color: colors.feedback.success },
  menu: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
