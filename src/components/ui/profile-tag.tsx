import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radius, space, typography } from '@/theme/tokens';

/** Figma `BellaData/Etiqueta de perfil` — Perfil: Administrador | Profissional | Recepção. */
export type ProfileTagProfile = 'administrator' | 'professional' | 'reception';

const LABELS: Record<ProfileTagProfile, string> = {
  administrator: 'Administrador',
  professional: 'Profissional',
  reception: 'Recepção',
};

export type ProfileTagProps = {
  /** Figma "Perfil". */
  profile: ProfileTagProfile;
  style?: StyleProp<ViewStyle>;
};

export function ProfileTag({ profile, style }: ProfileTagProps) {
  const solid = profile === 'administrator';
  return (
    <View
      accessible
      accessibilityLabel={`Perfil: ${LABELS[profile]}`}
      style={[
        styles.base,
        { backgroundColor: solid ? colors.action.primary : colors.surface.accent },
        style,
      ]}>
      <Text style={[styles.label, { color: solid ? colors.text.onAction : colors.action.primary }]}>
        {LABELS[profile]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space[12],
    paddingVertical: space[4],
    borderRadius: radius.pill,
  },
  label: { ...typography.labelCaption },
});
