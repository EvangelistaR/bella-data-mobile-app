import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, space, typography } from '@/theme/tokens';

import { Icon, type IconName } from './icon';

export type UserMenuProps = {
  /** Name of the user the menu is for; `null` keeps the menu closed. */
  userName: string | null;
  canEdit: boolean;
  canDelete: boolean;
  onClose: () => void;
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

/** Options sheet opened by the card's "more" button: Perfil for everyone; Editar for administrators and the user themselves; Excluir for administrators. */
export function UserMenu({ userName, canEdit, canDelete, onClose, onView, onEdit, onDelete }: UserMenuProps) {
  const [confirming, setConfirming] = useState(false);

  function close() {
    setConfirming(false);
    onClose();
  }

  return (
    <Modal visible={userName !== null} transparent animationType="fade" onRequestClose={close}>
      <Pressable style={styles.backdrop} onPress={close} accessibilityLabel="Fechar">
        <Pressable style={styles.sheet} onPress={() => {}}>
          <Text style={styles.title} numberOfLines={1}>
            {userName}
          </Text>
          {confirming ? (
            <>
              <Text style={styles.message}>Excluir este usuário? Essa ação não pode ser desfeita.</Text>
              <Option icon="trash" label="Confirmar exclusão" danger onPress={() => { setConfirming(false); onDelete(); }} />
              <Option label="Cancelar" onPress={() => setConfirming(false)} />
            </>
          ) : (
            <>
              <Option icon="user" label="Perfil" onPress={() => { close(); onView(); }} />
              {canEdit ? <Option icon="edit" label="Editar" onPress={() => { close(); onEdit(); }} /> : null}
              {canDelete ? <Option icon="trash" label="Excluir" danger onPress={() => setConfirming(true)} /> : null}
            </>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

export type ProfileMenuProps = {
  visible: boolean;
  userName: string;
  onClose: () => void;
  onViewProfile: () => void;
  onSignOut: () => void;
};

/** Options sheet opened from the signed-in user's avatar: Perfil | Sair. */
export function ProfileMenu({ visible, userName, onClose, onViewProfile, onSignOut }: ProfileMenuProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Fechar">
        <Pressable style={styles.sheet} onPress={() => {}}>
          <Text style={styles.title} numberOfLines={1}>
            {userName}
          </Text>
          <Option icon="user" label="Perfil" onPress={() => { onClose(); onViewProfile(); }} />
          <Option icon="logout" label="Sair" danger onPress={() => { onClose(); onSignOut(); }} />
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function Option({ label, icon, danger, onPress }: { label: string; icon?: IconName; danger?: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.option, pressed && styles.pressed]}>
      {icon ? <Icon name={icon} size={20} color={danger ? colors.feedback.error : colors.action.primary} /> : null}
      <Text style={[styles.optionLabel, danger && { color: colors.feedback.error }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(35,27,72,0.4)', justifyContent: 'center', alignItems: 'center', padding: space[24] },
  sheet: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: colors.surface.card,
    borderRadius: radius.md,
    padding: space[16],
    gap: space[4],
  },
  title: { ...typography.headingCard, color: colors.text.heading, paddingBottom: space[8] },
  message: { ...typography.bodySmall, color: colors.text.secondary, paddingBottom: space[8] },
  option: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: space[12], paddingHorizontal: space[12], borderRadius: radius.sm },
  pressed: { backgroundColor: colors.surface.accent },
  optionLabel: { ...typography.labelField, color: colors.text.heading },
});
