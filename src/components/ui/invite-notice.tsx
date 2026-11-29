import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, space, typography } from '@/theme/tokens';

import { Icon } from './icon';

export type InviteNoticeProps = {
  /** Figma "Título". */
  title?: string;
  /** Figma "Descrição". */
  description?: string;
};

/** Figma `BellaData/Aviso de convite`. */
export function InviteNotice({
  title = 'Senha criada por link',
  description = 'Enviaremos um link seguro para este e-mail. Por ele, o usuário poderá criar a própria senha.',
}: InviteNoticeProps) {
  return (
    <View style={styles.root}>
      <View style={styles.symbol}>
        <Icon name="mail" size={20} color={colors.text.onAction} />
      </View>
      <View style={styles.message}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space[12],
    padding: space[16],
    borderRadius: radius.sm,
    backgroundColor: colors.surface.accent,
  },
  symbol: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
    backgroundColor: colors.action.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: { flex: 1, gap: space[4] },
  title: { ...typography.labelField, color: colors.text.heading },
  description: { ...typography.bodySmall, color: colors.text.secondary },
});
