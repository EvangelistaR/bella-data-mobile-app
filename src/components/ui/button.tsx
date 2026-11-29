import { Pressable, StyleSheet, Text, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import { colors, elevation, radius, sizes, space, typography } from '@/theme/tokens';

import { Icon, type IconName } from './icon';

/** Figma `BellaData/Botão` — Tipo: Primário | Secundário | Texto. */
export type ButtonVariant = 'primary' | 'secondary' | 'text';

export type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  /** Figma "Tipo". */
  variant?: ButtonVariant;
  /** Figma "Rótulo". */
  label: string;
  /** Figma "Mostrar ícone" — trailing icon. */
  showIcon?: boolean;
  icon?: IconName;
  style?: StyleProp<ViewStyle>;
};

/**
 * Figma "Estado" (Padrão / Hover / Pressionado / Desabilitado) is derived:
 * hover and pressed come from the Pressable interaction state, disabled from `disabled`.
 */
export function Button({
  variant = 'primary',
  label,
  showIcon = true,
  icon = 'arrow',
  disabled,
  style,
  ...rest
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      style={(state) => {
        const { pressed } = state;
        const hovered = (state as { hovered?: boolean }).hovered;
        return [
          styles.base,
          containerStyle(variant, { disabled: !!disabled, hovered: !!hovered, pressed }),
          style,
        ];
      }}
      {...rest}>
      {({ pressed, ...state }) => {
        const hovered = (state as { hovered?: boolean }).hovered;
        const color = contentColor(variant, {
          disabled: !!disabled,
          darkFill: variant === 'primary' && (!!hovered || pressed),
        });
        return (
          <>
            <Text style={[styles.label, { color }]}>{label}</Text>
            {showIcon ? <Icon name={icon} size={18} color={color} /> : null}
          </>
        );
      }}
    </Pressable>
  );
}

type InteractionState = { disabled: boolean; hovered: boolean; pressed: boolean };

function containerStyle(variant: ButtonVariant, { disabled, hovered, pressed }: InteractionState): ViewStyle {
  if (disabled) {
    return {
      backgroundColor: colors.action.disabled,
      borderColor: variant === 'secondary' ? colors.border.default : 'transparent',
    };
  }
  const active = hovered || pressed;
  switch (variant) {
    case 'primary':
      return {
        backgroundColor: active ? colors.action.hover : colors.action.primary,
        borderColor: 'transparent',
        ...(active ? null : elevation.action),
      };
    case 'secondary':
      return {
        backgroundColor: active ? colors.surface.accent : colors.surface.card,
        borderColor: colors.action.primary,
      };
    case 'text':
      return {
        backgroundColor: active ? colors.surface.accent : 'transparent',
        borderColor: 'transparent',
      };
  }
}

function contentColor(variant: ButtonVariant, { disabled, darkFill }: { disabled: boolean; darkFill: boolean }) {
  if (disabled) return colors.text.disabled;
  if (variant === 'primary') return colors.text.onAction;
  return darkFill ? colors.text.onAction : colors.action.primary;
}

const styles = StyleSheet.create({
  base: {
    height: sizes.control,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space[12],
    paddingHorizontal: space[24],
    paddingVertical: space[12],
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  label: {
    ...typography.labelControl,
  },
});
