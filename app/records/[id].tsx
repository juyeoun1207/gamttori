import React, { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomText from '../_components/CustomText';
import Card from '../_components/Card';
import Button from '../_components/Button';

export default function RecordDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [answer, setAnswer] = useState('');
  const [poem, setPoem] = useState('시 (클릭 시 이미지가 보임 카드 인터랙션)');

  useEffect(() => {
    // 저장 키는 프로젝트에 맞춰 바꾸세요.
    (async () => {
      const a = await AsyncStorage.getItem(`poem_answer_${id}`); // 없으면 아래 키 fallback
      const a2 = await AsyncStorage.getItem('poem_answer');
      setAnswer(a ?? a2 ?? '');
    })();
  }, [id]);

  return (
    <View style={styles.container}>
      <View style={styles.headRow}>
        <CustomText weight="Bold" style={styles.title}>지난 기록들...</CustomText>
        <Image source={require('../../assets/images/gamttori_down.png')} style={styles.titleImg} />
      </View>

      {/* 시 카드(간단 인터랙션 자리) */}
      <Card style={styles.poemCard}>
        <Pressable onPress={() => {/* TODO: 이미지 뷰어 */}} android_ripple={{ color: '#e5e7eb' }}>
          <CustomText weight="Bold" style={{ fontSize: 22, lineHeight: 30 }}>
            {poem}
          </CustomText>
        </Pressable>
      </Card>

      {/* 나의 답변 */}
      <Card>
        <CustomText weight="Bold" style={{ fontSize: 26, marginBottom: 8 }}>
          나의 답변
        </CustomText>
        <CustomText style={{ fontSize: 16, lineHeight: 22 }}>{answer || '아직 답변이 없어요.'}</CustomText>

        <Button
          title="수정하기"
          size="lg"
          onPress={() => router.push('/home/poem')}
          style={{ alignSelf: 'flex-end', marginTop: 12 }}
        />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6f7', padding: 16, gap: 12 },
  headRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { fontSize: 35, paddingTop:40 },
  titleImg: { width: 100, marginTop:30, marginLeft:10, height: 100 },
  poemCard: { backgroundColor: '#e5e7eb' },
});
