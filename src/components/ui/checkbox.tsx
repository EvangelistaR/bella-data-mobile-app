import { Pressable, StyleSheet, Text, View, type PressableProps } from 'react-native';

import { colors, space, typography } from '@/theme/tokens';

import { Icon } from './icon';

export type CheckboxProps = Omit<PressableProps, 'children' | 'style' | 'onPress'> & {
  /** Figma "Estado=Marcado" (vs Desmarcado). */
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Figma "Rótulo". */
  label: string;
  /** Figma "Estado=Desabilitado". */
  disabled?: boolean;
};

/** Figma `BellaData/Checkbox` — Estado: Desmarcado | Marcado | Desabilitado (44px touch row). */
export function Checkbox({ checked, onCheckedChange, label, disabled, ...rest }: CheckboxProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled: !!disabled }}
      disabled={disabled}
      onPress={() => onCheckedChange?.(!checked)}
      style={styles.row}
      {...rest}>
      <View style={[styles.box, checked && styles.boxChecked]}>
        {checked ? <Icon name="check" size={16} color={colors.text.onAction} /> : null}
      </View>
      <Text style={[styles.label, disabled && { color: colors.text.disabled }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[12],
  },
  box: {
    width: 20,
    height: 20,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: colors.border.default,
    backgroundColor: colors.surface.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxChecked: {
    backgroundColor: colors.action.primary,
    borderColor: colors.action.primary,
  },
  label: {
    flexShrink: 1,
    ...typography.bodySmall,
    color: colors.text.secondary,
  },
});
