// app/home/index.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, View } from 'react-native';
import { API_CONFIG, poemApi } from '../../src/_lib/api';
import { supabase, testConnection } from '../../supabase';
import CustomText from '../_components/CustomText';
import MoodModal from './mood';

export default function Home() {
  const [count, setCount] = useState(0); // nn
  const [profiles, setProfiles] = useState([]); // Supabase profiles 데이터
  const [backendStatus, setBackendStatus] = useState<string>('확인 중...');
  const [showMoodModal, setShowMoodModal] = useState(false);

  // nn 불러오기 (키 이름은 원하는 걸로 통일해서 쓰면 돼요)
  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem('gamttori_count');
      setCount(parseInt(raw || '0', 10) || 0);
    })();
  }, []);

  // 백엔드 API 연결 테스트 및 Supabase 연결 테스트
  useEffect(() => {
    const testConnections = async () => {
      try {
        // 백엔드 API 연결 테스트
        if (API_CONFIG.ENABLE_BACKEND) {
          try {
            await poemApi.getTodayPoem();
            setBackendStatus('백엔드 API 연결 성공');
          } catch (error) {
            console.warn('백엔드 API 연결 실패:', error);
            setBackendStatus('백엔드 API 연결 실패');
          }
        } else {
          setBackendStatus('백엔드 API 비활성화');
        }

        // Supabase 연결 테스트
        const isConnected = await testConnection();
        if (!isConnected) {
          Alert.alert('연결 오류', 'Supabase에 연결할 수 없습니다. 설정을 확인해주세요.');
          return;
        }

        // profiles 테이블에서 데이터 가져오기
        const { data, error } = await supabase
          .from('profiles')
          .select('*');

        if (error) {
          console.error('Profiles 데이터 가져오기 오류:', error);
          Alert.alert('데이터 오류', '프로필 데이터를 가져올 수 없습니다.');
          return;
        }

        setProfiles(data || []);
        console.log('Profiles 데이터:', data);
      } catch (err) {
        console.error('연결 테스트 오류:', err);
        Alert.alert('오류', '데이터를 가져오는 중 오류가 발생했습니다.');
      }
    };

    testConnections();
  }, []);

  return (
    <View style={styles.container}>
      {/* 설정 버튼 */}
      <Pressable
        style={styles.settingsButton}
        onPress={() => router.push('/settings' as any)}
        android_ripple={{ color: '#d1d5db' }}
      >
        <CustomText style={styles.settingsText}>⚙️</CustomText>
      </Pressable>

      {/* 위쪽 두 버튼 */}
      <View style={styles.buttonsRow}>
        <Pressable
          style={styles.squareButton}
          onPress={() => setShowMoodModal(true)}
          android_ripple={{ color: '#d1d5db' }}
        >
          <CustomText weight="Bold" style={styles.buttonText}>오늘 기분 어때요?</CustomText>
        </Pressable>

        <Pressable
          style={styles.rectButton}
          onPress={() => router.push('/home/poem')}
          android_ripple={{ color: '#d1d5db' }}
        >
          <CustomText weight="Bold" style={styles.buttonText}>오늘의 시</CustomText>
        </Pressable>
      </View>

      {/* 진행도 nn/30 */}
      <View style={styles.progressWrap}>
        <CustomText weight="Bold" style={styles.progressText}>
          {count}/30
        </CustomText>
      </View>

      {/* 백엔드 API 및 Supabase 연결 상태 표시 */}
      <View style={styles.connectionInfo}>
        <CustomText weight="Medium" style={styles.connectionText}>
          {backendStatus}
        </CustomText>
        <CustomText weight="Medium" style={styles.connectionText}>
          Supabase 연결: {profiles.length > 0 ? '성공' : '대기 중...'}
        </CustomText>
        <CustomText weight="Regular" style={styles.connectionData}>
          Profiles 데이터: {profiles.length}개
        </CustomText>
      </View>

      
      {/* 마스코트 (남은 공간의 '정가운데') */}
      <View style={styles.mascotSlot}>
        <CustomText weight="Medium" style={styles.greeting}>오늘도 와주셔서 고마워요!</CustomText>
        <Image
          source={require('../../assets/images/gamttori.png')}
          style={styles.mascot}
          resizeMode="contain"
        />
      </View>

      {/* Mood 모달 */}
      <MoodModal
        visible={showMoodModal}
        onClose={() => setShowMoodModal(false)}
      />
    </View>
  );
}

const CARD_BG = '#757575';
const CARD_TEXT = '#FFFFFF';

const styles = StyleSheet.create({
  // 전체를 약간 아래로: paddingTop ↑
  container: { flex: 1, backgroundColor: '#FFFFFF', paddingTop: 56, paddingHorizontal: 16 },

  // 설정 버튼
  settingsButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  settingsText: { fontSize: 20 },

  buttonsRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    justifyContent: 'space-between',
    gap: 16,
    marginTop: 20,
    marginBottom: 20,
  },
  squareButton: {
    flex: 1,
    aspectRatio: 1,
    backgroundColor: CARD_BG,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rectButton: {
    flex: 0.8,
    backgroundColor: CARD_BG,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: { color: CARD_TEXT, fontSize: 20, textAlign: 'center' },

  // nn/30
  progressWrap: { alignItems: 'center', marginTop: 10 },
  progressText: { fontSize: 18, color: '#111' },

  // 연결 정보
  connectionInfo: { 
    alignItems: 'center', 
    marginTop: 10, 
    padding: 10, 
    backgroundColor: '#f0f0f0', 
    borderRadius: 8,
    marginHorizontal: 20
  },
  connectionText: { fontSize: 14, color: '#333', marginBottom: 4 },
  connectionData: { fontSize: 12, color: '#666' },

  // 인사말
  greeting: { fontSize: 20, color: '#111', textAlign: 'center', marginTop: 8 },

  // ▼ 남은 공간에서 "정가운데"
  mascotSlot: {
    flex: 1,
    justifyContent: 'center',  // 수직 가운데
    alignItems: 'center',       // 수평 가운데
  },
  mascot: { width: '80%', aspectRatio: 1, marginTop: 20 },
});
