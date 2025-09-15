// src/_lib/api.ts
import { Platform } from 'react-native';

export const API_BASE = __DEV__
  ? (Platform.OS === 'android'
      ? 'http://10.0.2.2:3000/api'   // ← 에뮬레이터
      : 'http://localhost:3000/api') // ← iOS 시뮬
  : 'https://your-prod-api.com/api';

// 백엔드 연결 제어 설정
export const API_CONFIG = {
  // 백엔드 연결을 사용할지 여부 (false로 설정하면 캐시만 사용)
  ENABLE_BACKEND: false, // ← 이 값을 false로 설정하면 백엔드 연결 안함
  
  // 연결 타임아웃 (밀리초)
  TIMEOUT: 3000,
  
  // 재시도 횟수
  RETRY_COUNT: 1,
};

// API 호출 래퍼 함수
export async function apiCall<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  if (!API_CONFIG.ENABLE_BACKEND) {
    throw new Error('백엔드 연결이 비활성화되어 있습니다. 캐시를 사용하세요.');
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}