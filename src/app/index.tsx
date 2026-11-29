import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Checkbox, PasswordField, TextField } from '@/components/ui';
import { MaxContentWidth } from '@/constants/theme';
import { signIn, signOut } from '@/lib/users';
import { colors, space, typography } from '@/theme/tokens';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Login screen — Figma "Aplicação · Login" (BellaData · Padrões). */
export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  // Login is always the first screen: any previous session ends here.
  useEffect(() => {
    signOut();
  }, []);

  async function handleSubmit() {
    const next: typeof errors = {};
    if (!email.trim()) next.email = 'Informe seu e-mail para entrar.';
    else if (!EMAIL_PATTERN.test(email.trim())) next.email = 'Use um e-mail válido, como nome@clinica.com.br.';
    if (!password) next.password = 'Digite sua senha para entrar.';
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    const user = await signIn(email, password);
    if (!user) {
      setErrors({ password: 'E-mail ou senha incorretos. Confira os dados e tente novamente.' });
      return;
    }
    setErrors({});
    router.replace('/home');
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            <Text style={styles.brand}>BellaData</Text>

            <View style={styles.header}>
              <Text style={styles.eyebrow}>—  BEM-VINDA DE VOLTA</Text>
              <Text accessibilityRole="header" style={styles.title}>
                Acesse sua clínica
              </Text>
              <Text style={styles.subtitle}>
                Entre para acompanhar sua equipe e manter a rotina organizada.
              </Text>
            </View>

            <View style={styles.form}>
              <TextField
                label="E-mail"
                icon="mail"
                placeholder="seu@email.com"
                value={email}
                onChangeText={setEmail}
                errorMessage={errors.email}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect={false}
                textContentType="emailAddress"
              />
              <PasswordField
                label="Senha"
                placeholder="Digite sua senha"
                value={password}
                onChangeText={setPassword}
                errorMessage={errors.password}
                autoCapitalize="none"
                autoComplete="current-password"
                textContentType="password"
              />

              <View style={styles.preferences}>
                <Checkbox checked={remember} onCheckedChange={setRemember} label="Lembrar de mim" />
                <Pressable accessibilityRole="link" hitSlop={12}>
                  <Text style={styles.forgot}>Esqueci minha senha</Text>
                </Pressable>
              </View>

              <Button label="Entrar" variant="primary" onPress={handleSubmit} />
            </View>

            <Text style={styles.footer}>
              Ainda não tem acesso?{'  '}
              <Text accessibilityRole="link">Criar conta</Text>
            </Text>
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
    paddingVertical: space[32],
    gap: space[32],
  },
  brand: { ...typography.headingSection, color: colors.action.primary },
  header: { gap: space[12] },
  eyebrow: { ...typography.labelEyebrow, color: colors.action.primary },
  title: { ...typography.headingScreen, color: colors.text.heading },
  subtitle: { ...typography.bodySmall, color: colors.text.secondary },
  form: { gap: space[16] },
  preferences: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space[8],
  },
  forgot: { ...typography.labelCaption, color: colors.action.primary, textAlign: 'right' },
  footer: { ...typography.bodySmall, color: colors.action.primary },
});
