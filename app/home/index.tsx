// app/home/index.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import CustomText from '../_components/CustomText';

export default function Home() {
  const [count, setCount] = useState(0); // nn

  // nn 불러오기 (키 이름은 원하는 걸로 통일해서 쓰면 돼요)
  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem('gamttori_count');
      setCount(parseInt(raw || '0', 10) || 0);
    })();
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
          onPress={() => router.push('/home/mood')}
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

      
      {/* 마스코트 (남은 공간의 '정가운데') */}
      <View style={styles.mascotSlot}>
        <CustomText weight="Medium" style={styles.greeting}>오늘도 와주셔서 고마워요!</CustomText>
        <Image
          source={require('../../assets/images/gamttori.png')}
          style={styles.mascot}
          resizeMode="contain"
        />
      </View>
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
