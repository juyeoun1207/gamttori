import React, { useEffect, useMemo } from 'react';
import { Image, FlatList, Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import CustomText from '../_components/CustomText';
import Card from '../_components/Card';
import Button from '../_components/Button';
import { useAuth } from '../_providers/AuthProvider';

const DAYS = Array.from({ length: 30 }, (_, i) => i + 1);

export default function Records() {
  const { token, initialized } = useAuth();
  const data = useMemo(() => DAYS, []);

  // 인증 확인 - 로그인되지 않은 경우 로그인 화면으로 이동
  useEffect(() => {
    if (initialized && !token) {
      console.log('로그인되지 않은 상태, 로그인 화면으로 이동');
      router.replace('/login/login');
    }
  }, [initialized, token]);

  // 초기화되지 않았거나 토큰이 없으면 아무것도 렌더링하지 않음
  if (!initialized || !token) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/* 타이틀 */}
      <View style={styles.headRow}>
        <CustomText weight="Bold" style={styles.title}>지난 기록들...</CustomText>
        <Image source={require('../../assets/images/gamttori_down.png')} style={styles.titleImg} />
      </View>

      {/* 안내 카드 */}
      <Card style={{ marginBottom: 16 }}>
        <CustomText weight="Bold" style={{ fontSize: 16, marginBottom: 12 }}>
        </CustomText>

        {/* 숫자 그리드 */}
        <FlatList
          data={data}
          numColumns={5}
          keyExtractor={(n) => String(n)}
          contentContainerStyle={{ gap: 12 }}
          columnWrapperStyle={{ gap: 12, marginBottom: 12 }}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => router.push(`/records/${item}`)}
              style={styles.numBtn}
              android_ripple={{ color: '#e5e7eb' }}
            >
              <CustomText weight="Bold" style={{ fontSize: 16 }}>{item}</CustomText>
            </Pressable>
          )}
        />

        {/* 그래프 버튼 */}
        <Button
          title="감정 그래프"
          variant="ghost"
          size="lg"
          onPress={() => router.push('/records/graph')}
          style={{ marginTop: 8, alignSelf: 'stretch' }}
        />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6f7', padding: 16 },
  headRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  title: { fontSize: 35, paddingTop:40 },
  titleImg: { width: 100, marginTop:30, marginLeft:10, height: 100 },
  numBtn: {
    flex: 1,
    minWidth: 56,
    height: 56,
    borderRadius: 10,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
