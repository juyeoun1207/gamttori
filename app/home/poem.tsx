import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { API_CONFIG, apiCall } from '../../src/_lib/api';
import Button from '../_components/Button';
import Card from '../_components/Card';
import CustomText from '../_components/CustomText';
import TextArea from '../_components/TextArea';
import TTSButton from '../_components/TTSButton';

type Step = 0 | 1 | 2 ;
type Poem = {
  id: number;
  day: number;
  date: string;
  title: string;
  author: string;
  content: string;
  source?: string;
};

export default function Poem() {
  const [step, setStep] = useState<Step>(0);
  const [answer, setAnswer] = useState('');
  const [recomposed, setRecomposed] = useState('');
  const [poem, setPoem] = useState<Poem | null>(null);
  const [loading, setLoading] = useState(false);

  const titles = useMemo(
    () => ['읽기', '재구성', '재구성'],
    []
  );

  useEffect(() => {
    const fetchPoem = async () => {
      try {
        setLoading(true);
        
        // 백엔드 연결이 활성화되어 있으면 API 호출 시도
        if (API_CONFIG.ENABLE_BACKEND) {
          try {
            const json = await apiCall<{success: boolean, data: Poem, error?: string}>('/poems/today');
            if (!json?.success) throw new Error(json?.error || '오늘의 시 로드 실패');

            setPoem(json.data);
            // 성공 시 캐시 업데이트
            await AsyncStorage.setItem('poem_today_cache', JSON.stringify(json.data));
            return; // 성공하면 함수 종료
          } catch (apiError) {
            console.warn('API 호출 실패:', apiError);
            // API 실패 시 캐시로 폴백
          }
        }
        
        // 백엔드 연결이 비활성화되었거나 API 호출이 실패한 경우 캐시 사용
        const cached = await AsyncStorage.getItem('poem_today_cache');
        if (cached) {
          setPoem(JSON.parse(cached));
          if (!API_CONFIG.ENABLE_BACKEND) {
            console.log('백엔드 연결 비활성화: 캐시된 시를 사용합니다.');
          } else {
            Alert.alert('오프라인', '서버 연결에 실패해 캐시된 시를 불러왔어요.');
          }
        } else {
          // 캐시도 없는 경우 기본 시 데이터 사용
          const defaultPoem: Poem = {
            id: 0,
            day: 1,
            date: new Date().toISOString(),
            title: '기본 시',
            author: '감또리',
            content: '오늘도 좋은 하루 되세요.\n감또리와 함께하는\n아름다운 시간입니다.',
            source: '감또리 앱'
          };
          setPoem(defaultPoem);
          await AsyncStorage.setItem('poem_today_cache', JSON.stringify(defaultPoem));
          Alert.alert('알림', '기본 시를 표시합니다.');
        }
      } catch (e) {
        console.error('시 로딩 오류:', e);
        Alert.alert('오류', '시를 불러오지 못했어요.');
      } finally {
        setLoading(false);
      }
    };

    fetchPoem();
  }, []);

  const goNext = () => setStep(s => (s < 2 ? ((s + 1) as Step) : s));
  const goPrev = () => setStep(s => (s > 0 ? ((s - 1) as Step) : s));

  const saveAnswer = async () => {
    await AsyncStorage.setItem('poem_answer', answer.trim());
  };
  const saveRecomposedAndFinish = async () => {
    await AsyncStorage.setItem('poem_recomposed', recomposed.trim());
    const raw = await AsyncStorage.getItem('gamttori_count');
    const n = parseInt(raw || '0', 10) || 0;
    await AsyncStorage.setItem('gamttori_count', String(Math.min(n + 1, 30)));
    router.replace('/home');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <CustomText weight="Bold" style={styles.header}>
          {titles[step]} {poem ? `· ${poem.title} (${poem.author})` : ''}
        </CustomText>

        {/* 로딩 표시 */}
        {loading && (
          <View style={{ paddingVertical: 40, alignItems: 'center' }}>
            <ActivityIndicator />
          </View>
        )}

        {/* STEP 0: 오늘의 시 보기 */}
        {step === 0 && !!poem && !loading && (
          <Card style={styles.card}>
            <View style={styles.poemHeader}>
              <CustomText weight="Bold" style={styles.bigText}>
                {poem.title} — {poem.author}{'\n\n'}
              </CustomText>
              <TTSButton 
                text={`${poem.title} - ${poem.author}. ${poem.content}`}
                disabled={!poem}
              />
            </View>
            <CustomText weight="Medium" style={{ fontSize: 18, lineHeight: 28 }}>
              {poem.content}
            </CustomText>
            {!!poem.source && (
              <CustomText style={{ marginTop: 16, color: '#6b7280' }}>
                출처: {poem.source}
              </CustomText>
            )}
          </Card>
        )}


        {/* STEP 2 */}
        {step === 1 && (
          <Card style={styles.card}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
              <CustomText weight="Bold" style={{ fontSize: 35, flex: 1 }}>
                Q. 000 님,{'\n'}오늘은 어떤 하루를 보내셨나요? 🔊
              </CustomText>
              <Image source={require('../../assets/images/gamttori_question.png')} style={{ width: 70, height: 80, marginRight: 10 }} />
            </View>
            <TextArea placeholder="답변을 말하거나 입력해주세요" value={answer} onChangeText={setAnswer} style={{ marginTop: 4, height:400 }} />
            <Button title="저장" onPress={saveAnswer} variant="ghost" size="lg" style={{ marginTop: 10, alignSelf: 'flex-end' }} />
          </Card>
        )}

        {step === 2 && (
          <Card style={styles.card}>
            <CustomText weight="Bold" style={{ fontSize: 35, marginBottom: 12 }}>
              시를 재구성해봐요!
            </CustomText>
            <CustomText style={{ marginBottom: 8 }}>
              시 띄우고 빈칸이 나오면 클릭해서 말하거나 입력할 수 있게 할 예정입니다. (?)
            </CustomText>
            <TextArea
              placeholder="여기에 재구성한 시를 입력해보세요"
              value={recomposed}
              onChangeText={setRecomposed}
              style={{ height: 480, marginTop:10 }}
            />
            <View style={styles.rowGap}>
              <Button title="저장하기" onPress={saveRecomposedAndFinish} size="lg" />
              <Button title="홈화면으로가기" variant="ghost" size="lg" onPress={() => router.replace('/home')} />
            </View>
          </Card>
        )}
      </ScrollView>

      {/* ▼ 하단 네비게이션: 이전 / (진행도) / 다음  */}
      <View style={styles.bottomBar}>
        <Button
          title="이전"
          variant="ghost"
          size="xl"
          onPress={goPrev}
          disabled={step === 0}
          style={[styles.navBtn, step === 0 && { opacity: 0.5 }]}
        />
        <CustomText style={styles.progress}>{step + 1} / 3</CustomText>
        <Button
          title="다음"
          variant="ghost"            // ← 이전과 동일한 스타일
          size="xl"                  // ← 크게
          onPress={goNext}
          disabled={step === 2}
          style={[styles.navBtn, { alignSelf: 'flex-end' }, step === 2 && { opacity: 0.5 }]}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f5f6f7' }, // 상단 잘림 방지
  container: { padding: 16, paddingBottom: 100 }, // 바닥 바 높이만큼 여유
  header: { fontSize: 16, color: '#6b7280', marginBottom: 12 },
  card: { paddingBottom: 14, width: '100%', height: 700, },
  bigText: { fontSize: 30, lineHeight: 30, marginBottom: 12 },
  poemHeader: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  rowGap: { flexDirection: 'row', gap: 12, marginTop: 12, alignSelf: 'flex-end' },

  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f5f6f7',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#e5e7eb',
  },
  navBtn: { width: '10%' }, // 두 버튼이 커지도록
  progress: { fontSize: 14, color: '#6b7280' },
});
