// app/records/index.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { API_CONFIG, apiCall } from '../../src/_lib/api';
import CustomText from '../_components/CustomText';

const STONE_IMAGE = require('../../assets/images/stone.png');
const DAYS_PER_STONE = 3;   // 3일차 단위로 언락

// 가운데 아래에서부터 S자 형태로 배치된 10개 위치
const POSITIONS = [
  // 아래쪽 행 (1-5번 돌): 오른쪽에서 왼쪽으로
  { xPct: 0.75, yPct: 0.82 }, // 1번 돌 (가장 아래 오른쪽)
  { xPct: 0.55, yPct: 0.78 }, // 2번 돌
  { xPct: 0.35, yPct: 0.82 }, // 3번 돌
  { xPct: 0.15, yPct: 0.78 }, // 4번 돌
  { xPct: 0.05, yPct: 0.82 }, // 5번 돌 (가장 아래 왼쪽)
  
  // 위쪽 행 (6-10번 돌): 왼쪽에서 오른쪽으로
  { xPct: 0.10, yPct: 0.58 }, // 6번 돌 (위쪽 왼쪽)
  { xPct: 0.30, yPct: 0.54 }, // 7번 돌
  { xPct: 0.50, yPct: 0.58 }, // 8번 돌
  { xPct: 0.70, yPct: 0.54 }, // 9번 돌
  { xPct: 0.85, yPct: 0.58 }, // 10번 돌 (가장 위 오른쪽)
];

// 돌 크기 배열 (아래쪽일수록 더 크게)
const STONE_SIZES = [
  90, // 1번 돌 (가장 아래) - 가장 큼
  85, // 2번 돌
  80, // 3번 돌
  75, // 4번 돌
  70, // 5번 돌
  65, // 6번 돌
  60, // 7번 돌
  55, // 8번 돌
  50, // 9번 돌
  45, // 10번 돌 (가장 위) - 가장 작음
];

type BlockProgress = {
  // blockIndex: 1~10 (1블록 = 1~3일, 2블록 = 4~6일, ...)
  blockIndex: number;
  reconstructed: boolean; // "시 재구성 완료" 여부
};

type Progress = {
  // 오늘이 몇 일차인지(선택): 나중에 백엔드에서 같이 줄 수 있음
  currentDay?: number;
  // 각 블록의 완료 상태
  blocks: BlockProgress[];
};

// 백엔드 연결 상태에 따라 진행상태를 가져오는 함수
async function fetchProgress(): Promise<Progress> {
  // 백엔드 연결이 활성화되어 있으면 API 호출 시도
  if (API_CONFIG.ENABLE_BACKEND) {
    try {
      const json = await apiCall<{success: boolean, data: Progress}>('/progress');
      if (json?.success) {
        // 성공 시 캐시 업데이트
        await AsyncStorage.setItem('progress_cache', JSON.stringify(json.data));
        return json.data;
      }
    } catch (apiError) {
      console.warn('진행상태 API 호출 실패:', apiError);
      // API 실패 시 캐시로 폴백
    }
  }
  
  // 백엔드 연결이 비활성화되었거나 API 호출이 실패한 경우 캐시 사용
  const cached = await AsyncStorage.getItem('progress_cache');
  if (cached) {
    const cachedData = JSON.parse(cached);
    if (!API_CONFIG.ENABLE_BACKEND) {
      console.log('백엔드 연결 비활성화: 캐시된 진행상태를 사용합니다.');
    }
    return cachedData;
  }
  
  // 캐시도 없는 경우 기본 진행상태 데이터 사용
  const defaultProgress: Progress = {
    currentDay: 6,
    blocks: Array.from({ length: 10 }, (_, i) => ({
      blockIndex: i + 1,
      reconstructed: i + 1 <= 2, // 1,2만 true (데모)
    })),
  };
  
  // 기본 데이터를 캐시에 저장
  await AsyncStorage.setItem('progress_cache', JSON.stringify(defaultProgress));
  return defaultProgress;
}

// 조건: 해당 돌(=해당 블록)의 "시 재구성 완료"가 true면 보이기
function isStoneUnlocked(progress: Progress | null, stoneIdxZeroBased: number) {
  if (!progress) return false;
  const blockIndex = stoneIdxZeroBased + 1; // 1~10
  const block = progress.blocks.find((b) => b.blockIndex === blockIndex);
  return !!block?.reconstructed;
}

export default function Records() {
  const [container, setContainer] = useState({ w: 0, h: 0 });
  const [progress, setProgress] = useState<Progress | null>(null);
  const [loading, setLoading] = useState(true);

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setContainer({ w: width, h: height });
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const p = await fetchProgress();
        if (mounted) setProgress(p);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <ImageBackground
      source={require('../../assets/images/storybg.png')}
      style={styles.bg}
      imageStyle={styles.bgImage}
      resizeMode="cover"
      onLayout={onLayout}
    >
      <View style={styles.container}>
        {/* 타이틀 */}
        <View style={styles.headRow}>
          <CustomText weight="Bold" style={styles.title}>감또리 이야기</CustomText>
          <Image source={require('../../assets/images/gamttori_down.png')} style={styles.titleImg} />
        </View>

        {/* 진행상태 안내(선택) */}
        {!!progress?.currentDay && (
          <CustomText style={{ marginTop: 8 }}>
            {`현재 진행: ${progress.currentDay}일차 (블록 크기: ${DAYS_PER_STONE}일)`}
          </CustomText>
        )}

        {/* 로딩 중 */}
        {loading && (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator />
            <CustomText style={{ marginTop: 8 }}>진행 상태를 불러오는 중…</CustomText>
          </View>
        )}

        {/* 돌 10개: 조건 충족한 것만 렌더 */}
        {!loading && container.w > 0 && POSITIONS.map((p, idx) => {
          if (!isStoneUnlocked(progress, idx)) {
            // 요구사항: 조건 만족해야 "보이도록" ⇒ 미충족이면 아예 렌더하지 않음
            return null;
          }
          const stoneSize = STONE_SIZES[idx];
          const left = p.xPct * container.w - stoneSize / 2;
          const top  = p.yPct * container.h - stoneSize / 2;
          const labelText = String(idx + 1); // 1~10

          return (
            <Pressable
              key={`stone-${idx + 1}`}
              style={[styles.stoneWrap, { left, top, width: stoneSize, height: stoneSize }]}
              onPress={() => router.push({ pathname: '/records/[id]', params: { id: String(idx + 1) } } as any)}
              android_ripple={{ color: '#e5e7eb' }}
              hitSlop={10}
            >
              <Image source={STONE_IMAGE} style={{ width: '100%', height: '100%' }} resizeMode="contain" />
              <View pointerEvents="none" style={styles.centerLabel}>
                <CustomText weight="Bold" style={styles.centerLabelText}>{labelText}</CustomText>
              </View>
            </Pressable>
          );
        })}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  bgImage: {
    width: '100%',
    height: '100%',
    // opacity: 0.95,
  },
  container: {
    flex: 1,
    padding: 16,
  },
  headRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  title: { fontSize: 35, paddingTop: 40 },
  titleImg: { width: 100, height: 100, marginTop: 30, marginLeft: 10 },

  stoneWrap: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerLabel: {
    position: 'absolute',
    inset: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerLabelText: {
    fontSize: 20,
    color: '#8B4513', // 어두운 갈색
    textShadowColor: 'rgba(255,255,255,0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});
