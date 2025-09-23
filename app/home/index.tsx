// app/home/index.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, ImageBackground, Pressable, StyleSheet, View } from 'react-native';
import CustomText from '../_components/CustomText';
import { useAuth } from '../_providers/AuthProvider';
import MoodModal from './mood';

export default function Home() {
  const { token, initialized } = useAuth();
  const [count, setCount] = useState(0);
  const [userInfo, setUserInfo] = useState<any>(null);
  const [showMoodModal, setShowMoodModal] = useState(false);

  // 로그인 확인
  useEffect(() => {
    if (initialized && !token) {
      router.replace('/login/login');
    }
  }, [initialized, token]);

  if (!initialized || !token) {
    return null;
  }

  // n일차 불러오기
  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem('gamttori_count');
      setCount(parseInt(raw || '0', 10) || 0);
    })();
  }, []);

  // 사용자 정보 불러오기
  useEffect(() => {
    (async () => {
      const userInfoStr = await AsyncStorage.getItem('user_info');
      if (userInfoStr) {
        setUserInfo(JSON.parse(userInfoStr));
      }
    })();
  }, [token]);

  return (
    <ImageBackground 
      source={require('../../assets/images/homebg.png')} 
      style={styles.container}
      resizeMode="cover"
    >
      {/* 상단 타이틀 */}
      <View style={styles.header}>
        <CustomText weight="Bold" style={styles.title}>감또리네</CustomText>
        <CustomText weight="Regular" style={styles.subtitle}>
          {userInfo?.nickname || '000'}님과 함께한 지 {count}일차
        </CustomText>
      </View>

      {/* 설정 버튼 */}
      <Pressable
        style={styles.settingsButton}
        onPress={() => router.push('/settings' as any)}
        android_ripple={{ color: '#d1d5db' }}
      >
        <CustomText style={styles.settingsText}>⚙️</CustomText>
      </Pressable>

      {/* 말풍선 버튼 */}
      <View style={styles.bubbleButtons}>
         <Pressable 
           style={styles.bubble} 
           onPress={() => setShowMoodModal(true)}
         >
           <Image 
             source={require('../../assets/images/smile.png')}
             style={styles.bubbleIcon}
             resizeMode="contain"
           />
           <CustomText style={styles.bubbleText}> 오늘 기분이 어때요?</CustomText>
         </Pressable>

         <Pressable 
           style={styles.bubble} 
           onPress={() => router.push('/home/poem')}
         >
           <Image 
             source={require('../../assets/images/book.png')}
             style={styles.bubbleIcon}
             resizeMode="contain"
           />
           <CustomText style={styles.bubbleText}> 시를 읽어볼까요?</CustomText>
         </Pressable>
      </View>

      {/* 중앙 캐릭터 */}
      <View style={styles.mascotContainer}>
        <Image
          source={require('../../assets/images/gamttori.png')}
          style={styles.mascot}
          resizeMode="contain"
        />
      </View>

      {/* 말풍선 답변 */}
      <View style={styles.replyBubble}>
        <CustomText style={styles.replyText}>만나서 반가워요!</CustomText>
      </View>

      {/* Mood 모달 */}
      <MoodModal
        visible={showMoodModal}
        onClose={() => setShowMoodModal(false)}
      />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'flex-start' },

   // 헤더
   header: {
     marginTop: 80,
     alignItems: 'center',
   },
   title: { 
     fontSize: 32, 
     color: '#000',
     fontFamily: 'MaruBuri-Bold',
   },
   subtitle: { 
     fontSize: 16, 
     color: '#333', 
     marginTop: 8, 
     textAlign: 'center',
     fontFamily: 'MaruBuri-Regular',
   },

   // 설정 버튼
   settingsButton: {
     position: 'absolute',
     top: 60,
     right: 20,
     width: 40,
     height: 40,
     borderRadius: 20,
     backgroundColor: 'rgba(243, 244, 246, 0.8)',
     justifyContent: 'center',
     alignItems: 'center',
     zIndex: 1,
   },
   settingsText: { fontSize: 20 },

  // 말풍선 버튼
  bubbleButtons: {
    position: 'absolute',
    left: 20,
    top: 200,
    gap: 12,
  },
   bubble: {
     backgroundColor: '#fff',
     borderRadius: 20,
     paddingHorizontal: 16,
     paddingVertical: 10,
     shadowColor: '#000',
     shadowOpacity: 0.1,
     shadowOffset: { width: 1, height: 1 },
     shadowRadius: 3,
     elevation: 2,
     flexDirection: 'row',
     alignItems: 'center',
     gap: 8,
   },
   bubbleText: { 
     fontSize: 20, 
     color: '#000',
     fontFamily: 'MaruBuri-SemiBold',
   },
   bubbleIcon: {
     width: 30,
     height: 30,
   },

  // 캐릭터
  mascotContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: 120,
  },
  mascot: { width: 200, height: 200 },

   // 답변 말풍선
   replyBubble: {
     position: 'absolute',
     bottom: 330,
     right: 50,
     backgroundColor: '#fff',
     borderRadius: 20,
     paddingHorizontal: 16,
     paddingVertical: 10,
     shadowColor: '#000',
     shadowOpacity: 0.1,
     shadowOffset: { width: 1, height: 1 },
     shadowRadius: 3,
     elevation: 2,
   },
   replyText: { 
     fontSize: 20, 
     color: '#000',
     fontFamily: 'MaruBuri-SemiBold',
   },

});
