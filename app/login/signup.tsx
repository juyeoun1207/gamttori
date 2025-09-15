import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AuthInput from '../_components/AuthInput';
import Button from '../_components/Button';
import CustomText from '../_components/CustomText';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');

  const validate = () => {
    if (!name || !email || !pw || !pw2) throw new Error('모든 항목을 입력해주세요.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('이메일 형식을 확인해주세요.');
    if (pw.length < 8) throw new Error('비밀번호는 8자 이상이어야 합니다.');
    if (pw !== pw2) throw new Error('비밀번호가 일치하지 않습니다.');
  };

  const onSignup = async () => {
    try {
      validate();
      // TODO: 실제 회원가입 API 연동
      // await api.signUp({ name, email, password: pw });
      router.replace({ pathname: '/login/signup-complete', params: { name } });
    } catch (e: any) {
      Alert.alert('가입 실패', e?.message ?? '다시 시도해주세요.');
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.container}>
        <View>
          <Pressable onPress={() => router.back()} hitSlop={8}>
            <CustomText style={styles.backArrow}>‹</CustomText>
          </Pressable>
          <CustomText weight="Bold" style={styles.title}>
            처음 오신 것을{'\n'}환영합니다!
          </CustomText>

          <View style={{ height: 20, marginTop:80 }} />
          <AuthInput placeholder="이름을 적어주세요." value={name} onChangeText={setName} />
          <View style={{ height: 12 }} />
          <AuthInput
            placeholder="이메일을 적어주세요."
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          <View style={{ height: 12 }} />
          <AuthInput
            placeholder="비밀번호를 적어주세요."
            secure
            autoCapitalize="none"
            value={pw}
            onChangeText={setPw}
          />
          <View style={{ height: 12 }} />
          <AuthInput
            placeholder="비밀번호를 다시 적어주세요."
            secure
            autoCapitalize="none"
            value={pw2}
            onChangeText={setPw2}
          />
        </View>

        <Button title="동의하고 가입하기" size="xl" onPress={onSignup} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    justifyContent: 'space-between',
  },
  backArrow: { fontSize: 22, width: 22, height: 22, textAlign: 'center', marginBottom: 8 },
  title: { fontSize: 32, lineHeight: 40, marginTop: 30 },
});
