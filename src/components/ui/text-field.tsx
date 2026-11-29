import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { colors, radius, sizes, space, typography } from '@/theme/tokens';

import { Icon, type IconName } from './icon';

export type TextFieldProps = Omit<TextInputProps, 'style' | 'editable'> & {
  /** Figma "Rótulo". */
  label: string;
  /** Figma "Mensagem" — helper text. */
  message?: string;
  /** Figma "Mensagem de erro". Setting it activates the Figma "Estado=Erro". */
  errorMessage?: string;
  /** Figma "Ícone". */
  icon?: IconName;
  /** Figma "Estado=Desabilitado". */
  disabled?: boolean;
  /** Optional trailing slot inside the control (used by PasswordField). */
  trailing?: ReactNode;
};

/**
 * Figma `BellaData/Campo`. "Estado" is derived:
 * Padrão (empty) / Preenchido (has value) / Foco (focused) / Erro (`errorMessage`) / Desabilitado (`disabled`).
 */
export function TextField({
  label,
  message,
  errorMessage,
  icon = 'mail',
  disabled,
  trailing,
  onFocus,
  onBlur,
  ...inputProps
}: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  const hasError = !!errorMessage && !disabled;

  return (
    <View style={styles.root}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.control, controlStyle({ disabled: !!disabled, hasError, focused })]}>
        <Icon name={icon} size={20} color={hasError ? colors.feedback.error : colors.action.primary} />
        <TextInput
          {...inputProps}
          editable={!disabled}
          accessibilityLabel={label}
          placeholderTextColor={colors.text.placeholder}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          style={styles.input}
        />
        {trailing}
      </View>
      {hasError ? (
        <Text style={[styles.message, { color: colors.feedback.error }]}>{errorMessage}</Text>
      ) : message ? (
        <Text style={styles.message}>{message}</Text>
      ) : null}
    </View>
  );
}

/** Figma `BellaData/Senha` — password field with show/hide toggle (trailing eye icon). */
export type PasswordFieldProps = Omit<TextFieldProps, 'icon' | 'secureTextEntry'>;

export function PasswordField({ label = 'Senha', ...props }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  return (
    <TextField
      {...props}
      label={label}
      icon="lock"
      secureTextEntry={!visible}
      trailing={
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={visible ? 'Ocultar senha' : 'Mostrar senha'}
          disabled={props.disabled}
          hitSlop={12}
          onPress={() => setVisible((v) => !v)}>
          <Icon name="eye" size={20} />
        </Pressable>
      }
    />
  );
}

function controlStyle({ disabled, hasError, focused }: { disabled: boolean; hasError: boolean; focused: boolean }) {
  if (disabled) {
    return { backgroundColor: colors.surface.subtle, borderColor: colors.border.default, borderWidth: 1.5 };
  }
  if (hasError) {
    return { backgroundColor: colors.surface.card, borderColor: colors.border.error, borderWidth: 2 };
  }
  if (focused) {
    return {
      backgroundColor: colors.surface.card,
      borderColor: colors.border.focus,
      borderWidth: 2,
      // Figma focus ring: 0 0 0 4px rgba(73,55,136,0.14)
      boxShadow: '0px 0px 0px 4px rgba(73,55,136,0.14)',
    };
  }
  return { backgroundColor: colors.surface.card, borderColor: colors.border.default, borderWidth: 1.5 };
}

const styles = StyleSheet.create({
  root: { gap: space[8] },
  label: { ...typography.labelField, color: colors.text.heading },
  control: {
    height: sizes.control,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[12],
    paddingHorizontal: space[16],
    paddingVertical: space[12],
    borderRadius: radius.sm,
  },
  // No fixed `lineHeight` on TextInput: it clips the bottom of letters (descenders) on iOS/Android.
  input: {
    flex: 1,
    alignSelf: 'stretch',
    fontSize: typography.bodyDefault.fontSize,
    fontWeight: typography.bodyDefault.fontWeight,
    color: colors.text.primary,
    paddingVertical: 0,
    paddingHorizontal: 0,
    textAlignVertical: 'center',
  },
  message: { ...typography.labelCaption, color: colors.text.secondary },
});
