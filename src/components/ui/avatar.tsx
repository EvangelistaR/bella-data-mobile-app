import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { colors, radius, sizes, typography } from '@/theme/tokens';

/** Figma `BellaData/Avatar` — Tom: Lavanda | Rosa | Azul | Âmbar; Presença: Online | Offline. */
export type AvatarTone = 'lavender' | 'rose' | 'blue' | 'amber';
export type AvatarPresence = 'online' | 'offline';

const TONES: Record<AvatarTone, { background: string; text: string }> = {
  lavender: { background: colors.surface.accent, text: colors.action.primary },
  rose: { background: colors.avatar.rose, text: colors.avatar.roseText },
  blue: { background: colors.avatar.blue, text: colors.avatar.blueText },
  amber: { background: colors.avatar.amber, text: colors.avatar.amberText },
};

export type AvatarProps = {
  /** Figma "Iniciais". */
  initials: string;
  tone?: AvatarTone;
  presence?: AvatarPresence;
};

export function Avatar({ initials, tone = 'lavender', presence = 'offline' }: AvatarProps) {
  const { background, text } = TONES[tone];
  return (
    <View style={[styles.base, { backgroundColor: background }]} accessibilityLabel={`Avatar ${initials}, ${presence}`}>
      <Text style={[styles.initials, { color: text }]}>{initials}</Text>
      {presence === 'online' ? (
        <View style={styles.presence}>
          <Svg width={10} height={10} viewBox="0 0 10 10">
            <Circle cx={5} cy={5} r={4} fill={colors.avatar.online} stroke="#FFFFFF" strokeWidth={2} />
          </Svg>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    width: sizes.avatar,
    height: sizes.avatar,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: { ...typography.labelControl },
  presence: { position: 'absolute', left: 38, top: 36, width: 10, height: 10 },
});
