import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AuthInput from '../_components/AuthInput';
import Button from '../_components/Button';
import CustomText from '../_components/CustomText';
import { useAuth } from '../_providers/AuthProvider';

export default function Login() {
  const { signIn } = useAuth();
  const [id, setId] = useState('');
  const [pw, setPw] = useState('');

  const onLogin = async () => {
    try {
      if (!id || !pw) throw new Error('아이디와 비밀번호를 입력해주세요.');
      // TODO: 실제 로그인 API 연동
      // await api.signIn({ id, pw });
      
      // 임시 토큰으로 로그인 처리 (실제 API 연동 시 제거)
      const tempToken = 'temp_token_' + Date.now();
      await signIn(tempToken);
      
      router.replace('/home'); // 로그인 성공 후 이동 경로 수정
    } catch (e: any) {
      Alert.alert('로그인 실패', e?.message ?? '다시 시도해주세요.');
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.container}>
        <View style={styles.topSection}>
          <CustomText weight="Bold" style={styles.title}>
            안녕하세요,{'\n'}만나서 반가워요!
          </CustomText>

          <View style={{ height: 20 }} />
          <AuthInput
            placeholder="아이디를 입력해주세요."
            autoCapitalize="none"
            value={id}
            onChangeText={setId}
          />
          <View style={{ height: 12 }} />
          <AuthInput
            placeholder="비밀번호를 입력해주세요."
            secure
            autoCapitalize="none"
            value={pw}
            onChangeText={setPw}
          />
        </View>

        <View style={styles.centerSection}>
          <Button title="로그인 하기" size="xl" onPress={onLogin} />
        </View>

        <View style={styles.bottomSection}>
          <Pressable onPress={() => router.push('/login/signup')} style={{ alignItems: 'center' }}>
            <CustomText style={styles.signUpText}>
              아직 회원이 아니신가요?  <CustomText style={styles.signUpLink}>→ 지금 가입하기</CustomText>
            </CustomText>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
  },
  topSection: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingTop: 40,
  },
  centerSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomSection: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 20,
  },
  title: { fontSize: 32, lineHeight: 40 },
  helpLink: { textAlign: 'right', marginTop: 10, fontSize: 13, color: '#6b7280' },
  signUpText: { fontSize: 14, color: '#374151' },
  signUpLink: { color: '#0ea5a4' },
});
