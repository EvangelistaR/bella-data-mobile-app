import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, FilterChip, IconButton, PasswordField, TextField } from '@/components/ui';
import type { ProfileTagProfile } from '@/components/ui/profile-tag';
import { MaxContentWidth } from '@/constants/theme';
import { createUser, getSessionUser, getUser, updateUser } from '@/lib/users';
import { colors, space, typography } from '@/theme/tokens';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD = 8;

const ROLES: { value: ProfileTagProfile; label: string }[] = [
  { value: 'administrator', label: 'Administrador' },
  { value: 'professional', label: 'Profissional' },
  { value: 'reception', label: 'Recepção' },
];

type Errors = Partial<Record<'firstName' | 'lastName' | 'email' | 'password' | 'profile', string>>;

/** Create/edit user form. Create: administrators only. Edit: administrators, or a user editing themselves (cargo locked). */
export function UserForm({ userId }: { userId?: string }) {
  const editing = !!userId;
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);
  const [canChangeRole, setCanChangeRole] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [profile, setProfile] = useState<ProfileTagProfile | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    getSessionUser().then((session) => {
      if (!active) return;
      const isAdmin = session?.profile === 'administrator';
      if (!session || (!isAdmin && session.id !== userId)) {
        router.replace(session ? '/home' : '/');
        return;
      }
      setCanChangeRole(isAdmin);
      if (!userId) {
        setAllowed(true);
        return;
      }
      getUser(userId).then((user) => {
        if (!active) return;
        if (!user) {
          router.replace('/home');
          return;
        }
        const [first, ...rest] = user.name.split(' ');
        setFirstName(first);
        setLastName(rest.join(' '));
        setEmail(user.email);
        setProfile(user.profile);
        setAllowed(true);
      });
    });
    return () => {
      active = false;
    };
  }, [router, userId]);

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace('/home');
  }

  async function handleSubmit() {
    const next: Errors = {};
    if (!firstName.trim()) next.firstName = 'Informe o primeiro nome.';
    if (!lastName.trim()) next.lastName = 'Informe o sobrenome.';
    if (!email.trim()) next.email = 'Informe o e-mail.';
    else if (!EMAIL_PATTERN.test(email.trim())) next.email = 'Use um e-mail válido, como nome@clinica.com.br.';
    if (!password && !editing) next.password = 'Defina uma senha.';
    else if (password && password.length < MIN_PASSWORD) next.password = `A senha precisa ter ao menos ${MIN_PASSWORD} caracteres.`;
    if (!profile) next.profile = 'Escolha o cargo.';
    if (Object.keys(next).length > 0 || !profile) {
      setErrors(next);
      return;
    }

    setSubmitting(true);
    const result = userId
      ? await updateUser(userId, { firstName, lastName, email, password, profile })
      : await createUser({ firstName, lastName, email, password, profile });
    setSubmitting(false);
    if (!result.ok) {
      if (result.reason === 'email-taken') setErrors({ email: 'Já existe um usuário com este e-mail.' });
      else if (result.reason === 'last-admin') setErrors({ profile: 'Deve existir ao menos um administrador.' });
      else router.replace('/home');
      return;
    }
    goBack();
  }

  if (!allowed) return <SafeAreaView style={styles.safeArea} />;

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            <IconButton action="back" onPress={goBack} />

            <View style={styles.header}>
              <Text style={styles.eyebrow}>{editing ? '—  EDITAR ACESSO' : '—  NOVO ACESSO'}</Text>
              <Text accessibilityRole="header" style={styles.title}>
                {editing ? 'Editar usuário' : 'Novo usuário'}
              </Text>
              <Text style={styles.subtitle}>
                {editing
                  ? 'Atualize os dados e o cargo. Deixe a senha em branco para mantê-la.'
                  : 'Cadastre uma pessoa da equipe e defina o cargo dela.'}
              </Text>
            </View>

            <View style={styles.form}>
              <TextField
                label="Primeiro nome"
                icon="user"
                placeholder="Maria"
                value={firstName}
                onChangeText={setFirstName}
                errorMessage={errors.firstName}
                autoCapitalize="words"
                autoComplete="given-name"
                textContentType="givenName"
              />
              <TextField
                label="Sobrenome"
                icon="user"
                placeholder="Silva"
                value={lastName}
                onChangeText={setLastName}
                errorMessage={errors.lastName}
                autoCapitalize="words"
                autoComplete="family-name"
                textContentType="familyName"
              />
              <TextField
                label="E-mail"
                icon="mail"
                placeholder="nome@clinica.com.br"
                value={email}
                onChangeText={setEmail}
                errorMessage={errors.email}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                textContentType="emailAddress"
              />
              <PasswordField
                label="Senha"
                placeholder={editing ? 'Deixe em branco para manter' : 'Mínimo de 8 caracteres'}
                value={password}
                onChangeText={setPassword}
                errorMessage={errors.password}
                autoCapitalize="none"
                // iOS treats an e-mail + secure field as a sign-up form and applies "Strong Password"
                // autofill (yellow field), which blocks typing in the simulator. `oneTimeCode` opts out.
                autoComplete="off"
                textContentType="oneTimeCode"
              />

              <View style={styles.roleGroup}>
                <Text style={styles.roleLabel}>Cargo</Text>
                <View style={styles.roles}>
                  {ROLES.filter(({ value }) => canChangeRole || value === profile).map(({ value, label }) => (
                    <FilterChip
                      key={value}
                      label={label}
                      active={profile === value}
                      disabled={!canChangeRole}
                      onPress={() => setProfile(value)}
                    />
                  ))}
                </View>
                {errors.profile ? <Text style={styles.roleError}>{errors.profile}</Text> : null}
              </View>

              <Button label={editing ? 'Salvar alterações' : 'Criar usuário'} variant="primary" disabled={submitting} onPress={handleSubmit} />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safeArea: { flex: 1, backgroundColor: colors.surface.canvas },
  scroll: { flexGrow: 1, alignItems: 'center' },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth / 2,
    paddingHorizontal: space[24],
    paddingVertical: space[24],
    gap: space[24],
    alignItems: 'flex-start',
  },
  header: { gap: space[12], alignSelf: 'stretch' },
  eyebrow: { ...typography.labelEyebrow, color: colors.action.primary },
  title: { ...typography.headingScreen, color: colors.text.heading },
  subtitle: { ...typography.bodySmall, color: colors.text.secondary },
  form: { gap: space[16], alignSelf: 'stretch' },
  roleGroup: { gap: space[8] },
  roleLabel: { ...typography.labelField, color: colors.text.heading },
  roles: { flexDirection: 'row', flexWrap: 'wrap', gap: space[4] },
  roleError: { ...typography.labelCaption, color: colors.feedback.error },
});
