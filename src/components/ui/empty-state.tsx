import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, space, typography } from '@/theme/tokens';

import { Icon } from './icon';

export type EmptyStateProps = {
  /** Figma "Título". */
  title?: string;
  /** Figma "Descrição". */
  description?: string;
};

/** Figma `BellaData/Estado vazio`. */
export function EmptyState({
  title = 'Nenhum usuário encontrado',
  description = 'Tente buscar por outro nome ou e-mail.',
}: EmptyStateProps) {
  return (
    <View style={styles.root}>
      <Icon name="search" size={24} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    minHeight: 190,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space[12],
    padding: space[24],
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border.default,
    backgroundColor: colors.surface.card,
  },
  title: { ...typography.headingCard, color: colors.text.heading, textAlign: 'center' },
  description: { ...typography.bodySmall, color: colors.text.secondary, textAlign: 'center' },
});
