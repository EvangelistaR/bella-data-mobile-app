import { Pressable, StyleSheet, type PressableProps } from 'react-native';

import { colors, radius, sizes } from '@/theme/tokens';

import { Icon, type IconName } from './icon';

/** Figma `BellaData/Botão de ícone` — Ação: Voltar | Adicionar | Menu. */
export type IconButtonAction = 'back' | 'add' | 'menu';

const ACTIONS: Record<IconButtonAction, { icon: IconName; label: string; background: string }> = {
  back: { icon: 'back', label: 'Voltar', background: colors.surface.accent },
  add: { icon: 'plus', label: 'Adicionar', background: colors.surface.card },
  menu: { icon: 'more', label: 'Menu', background: colors.surface.accent },
};

export type IconButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  /** Figma "Ação". */
  action: IconButtonAction;
};

export function IconButton({ action, disabled, ...rest }: IconButtonProps) {
  const { icon, label, background } = ACTIONS[action];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: background, opacity: disabled ? 0.5 : pressed ? 0.8 : 1 },
      ]}
      {...rest}>
      <Icon name={icon} size={20} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    width: sizes.iconButton,
    height: sizes.iconButton,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
