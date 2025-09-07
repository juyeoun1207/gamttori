// app/home/mood.tsx
import React, { useState } from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import CustomText from '../_components/CustomText';
import Button from '../_components/Button';

const EMOJIS = ['😄', '🙂', '😐', '🙁', '😢'];

export default function MoodModal() {
  const [selected, setSelected] = useState<string | null>(null);

  const onSave = async () => {
    if (!selected) return;
    await AsyncStorage.setItem('mood_last', selected);
    // 필요하면 카운트도 올리기:
    // const raw = await AsyncStorage.getItem('gamttori_count');
    // const n = parseInt(raw || '0', 10) || 0;
    // await AsyncStorage.setItem('gamttori_count', String(Math.min(n + 1, 30)));
    router.back(); // 모달 닫기
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.container}>
        <CustomText weight="Bold" style={styles.title}>
          오늘 기분 어때요?
        </CustomText>

        <View style={styles.emojiRow}>
          {EMOJIS.map((e) => {
            const isActive = selected === e;
            return (
              <Pressable
                key={e}
                onPress={() => setSelected(e)}
                style={[styles.emojiBtn, isActive && styles.emojiActive]}
                android_ripple={{ color: '#e5e7eb', borderless: true }}
                hitSlop={8}
              >
                <CustomText style={styles.emojiText}>{e}</CustomText>
              </Pressable>
            );
          })}
        </View>

        <Button
          title="저장"
          size="xl"
          onPress={onSave}
          style={[styles.saveBtn, !selected && { opacity: 0.5 }]}
          disabled={!selected}
        />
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
    alignItems: 'center',
    justifyContent: 'space-between', // 위: 제목/이모지, 아래: 저장버튼
  },
  title: {
    fontSize: 28,
    textAlign: 'center',
    marginTop: 12,
  },
  emojiRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  emojiBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fafafa',
  },
  emojiActive: {
    borderColor: '#ec7600',
    backgroundColor: '#fff3e6',
  },
  emojiText: { fontSize: 34 },
  saveBtn: {
    alignSelf: 'stretch',
    marginBottom: 16,
  },
});
