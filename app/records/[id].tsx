import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { API_CONFIG, poemApi, type Poem } from '../../src/_lib/api';
import Button from '../_components/Button';
import Card from '../_components/Card';
import CustomText from '../_components/CustomText';
import TTSButton from '../_components/TTSButton';

export default function RecordDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [answer, setAnswer] = useState('');
  const [poemData, setPoemData] = useState<Poem | null>(null);
  const [showPoemModal, setShowPoemModal] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // 저장 키는 프로젝트에 맞춰 바꾸세요.
    (async () => {
      const a = await AsyncStorage.getItem(`poem_answer_${id}`); // 없으면 아래 키 fallback
      const a2 = await AsyncStorage.getItem('poem_answer');
      setAnswer(a ?? a2 ?? '');
      
      // 시 데이터 로드
      await loadPoemData();
    })();
  }, [id]);

  const loadPoemData = async () => {
    try {
      setLoading(true);
      const dayNumber = parseInt(id || '1', 10);
      
      // 백엔드 연결이 활성화되어 있으면 API 호출 시도
      if (API_CONFIG.ENABLE_BACKEND) {
        try {
          const response = await poemApi.getPoemByDay(dayNumber);
          if (response.success) {
            setPoemData(response.data);
            return;
          }
        } catch (apiError) {
          console.warn('API 호출 실패:', apiError);
        }
      }
      
      // 캐시에서 시 데이터 로드
      const cachedPoem = await AsyncStorage.getItem(`poem_${dayNumber}_cache`);
      if (cachedPoem) {
        setPoemData(JSON.parse(cachedPoem));
      } else {
        // 기본 시 데이터
        setPoemData({
          id: dayNumber,
          day: dayNumber,
          date: new Date().toISOString(),
          title: `${dayNumber}일차 시`,
          author: '감또리',
          content: '오늘도 좋은 하루 되세요.\n감또리와 함께하는\n아름다운 시간입니다.',
          source: '감또리 앱'
        });
      }
    } catch (error) {
      console.error('시 데이터 로딩 오류:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePoemPress = () => {
    if (poemData) {
      setShowPoemModal(true);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headRow}>
        <Pressable
          onPress={() => router.back()}
          style={styles.backButton}
          android_ripple={{ color: '#d1d5db' }}
        >
          <CustomText style={styles.backButtonText}>←</CustomText>
        </Pressable>
        <CustomText weight="Bold" style={styles.title}>지난 기록들...</CustomText>
        <Image source={require('../../assets/images/gamttori_down.png')} style={styles.titleImg} />
      </View>

      {/* 시 카드(클릭 시 모달로 시 전문 표시) */}
      <Card style={styles.poemCard}>
        <Pressable onPress={handlePoemPress} android_ripple={{ color: '#e5e7eb' }}>
          <CustomText weight="Bold" style={{ fontSize: 22, lineHeight: 30 }}>
            {poemData ? `${poemData.title} - ${poemData.author}` : '시를 불러오는 중...'}
          </CustomText>
          <CustomText style={{ fontSize: 14, color: '#666', marginTop: 8 }}>
            클릭하여 시 전문 보기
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

      {/* 시 전문 모달 */}
      <Modal
        visible={showPoemModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowPoemModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {poemData && (
              <>
                <View style={styles.modalHeader}>
                  <CustomText weight="Bold" style={styles.modalTitle}>
                    {poemData.title} — {poemData.author}
                  </CustomText>
                  <Pressable 
                    onPress={() => setShowPoemModal(false)} 
                    style={styles.closeButton}
                  >
                    <CustomText style={styles.closeButtonText}>✕</CustomText>
                  </Pressable>
                </View>
                
                <ScrollView 
                  style={styles.poemScrollView}
                  showsVerticalScrollIndicator={true}
                  contentContainerStyle={styles.poemScrollContent}
                >
                  <View style={styles.poemContent}>
                    <View style={styles.poemHeader}>
                      <CustomText weight="Bold" style={styles.poemTitle}>
                        {poemData.title}
                      </CustomText>
                      <TTSButton 
                        text={`${poemData.title} - ${poemData.author}. ${poemData.content}`}
                        disabled={!poemData}
                      />
                    </View>
                    
                    <CustomText weight="Medium" style={styles.poemText}>
                      {poemData.content}
                    </CustomText>
                    
                    {poemData.source && (
                      <CustomText style={styles.poemSource}>
                        출처: {poemData.source}
                      </CustomText>
                    )}
                  </View>
                </ScrollView>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6f7', padding: 16, gap: 12 },
  headRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  backButtonText: {
    fontSize: 20,
    color: '#374151',
    fontWeight: 'bold',
  },
  title: { fontSize: 35, paddingTop:40, flex: 1 },
  titleImg: { width: 100, marginTop:30, marginLeft:10, height: 100 },
  poemCard: { backgroundColor: '#e5e7eb' },
  
  // 모달 스타일
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
    maxWidth: 500,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    flex: 1,
    marginRight: 12,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 18,
    color: '#666',
  },
  poemScrollView: {
    flex: 1,
    maxHeight: '70%',
  },
  poemScrollContent: {
    flexGrow: 1,
  },
  poemContent: {
    flex: 1,
  },
  poemHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  poemTitle: {
    fontSize: 24,
    lineHeight: 30,
    flex: 1,
    marginRight: 12,
  },
  poemText: {
    fontSize: 18,
    lineHeight: 28,
    marginBottom: 16,
  },
  poemSource: {
    fontSize: 14,
    color: '#6b7280',
    fontStyle: 'italic',
  },
});
