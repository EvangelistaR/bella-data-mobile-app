import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { colors, radius, sizes, space, typography } from '@/theme/tokens';

import { Icon } from './icon';

export type SearchFieldProps = Omit<TextInputProps, 'style'>;

/** Figma `BellaData/Busca`. */
export function SearchField({ placeholder = 'Buscar por nome ou e-mail', ...rest }: SearchFieldProps) {
  return (
    <View style={styles.control}>
      <Icon name="search" size={20} />
      <TextInput
        accessibilityLabel={placeholder}
        placeholder={placeholder}
        placeholderTextColor={colors.text.secondary}
        returnKeyType="search"
        style={styles.input}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  control: {
    height: sizes.control,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[12],
    paddingHorizontal: space[16],
    paddingVertical: space[12],
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border.default,
    backgroundColor: colors.surface.card,
  },
  // No fixed `lineHeight` on TextInput: it clips the bottom of letters (descenders).
  input: {
    flex: 1,
    alignSelf: 'stretch',
    fontSize: typography.bodyDefault.fontSize,
    fontWeight: typography.bodyDefault.fontWeight,
    color: colors.text.primary,
    padding: 0,
    textAlignVertical: 'center',
  },
});
