import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native';

import { colors, radius, sizes, space, typography } from '@/theme/tokens';

export type FilterChipProps = Omit<PressableProps, 'children' | 'style'> & {
  /** Figma "Rótulo". */
  label: string;
  /** Figma "Estado=Ativo" (vs Inativo). */
  active?: boolean;
};

/** Figma `BellaData/Filtro` — Estado: Inativo | Ativo. */
export function FilterChip({ label, active = false, ...rest }: FilterChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      style={[styles.base, active ? styles.active : styles.inactive]}
      {...rest}>
      <Text style={[styles.label, { color: active ? colors.text.onAction : colors.text.secondary }]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: sizes.touch,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space[16],
    paddingVertical: space[8],
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  active: { backgroundColor: colors.action.primary, borderColor: colors.action.primary },
  inactive: { backgroundColor: colors.surface.card, borderColor: colors.border.default },
  label: { ...typography.labelField },
});
