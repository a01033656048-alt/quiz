// ==========================================
// 1. Firebase 프로젝트 설정 정보
// Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹)에서 복사한 값을 빈칸("") 안에 넣어주세요.
// ==========================================
const firebaseConfig = {
  apiKey: "AIzaSyAvA5LTYHcwTTyBM1J-wUpC1jVc6pxeIdc",
  authDomain: "quiz-4994a.firebaseapp.com",
  databaseURL: "https://quiz-4994a-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "quiz-4994a",
  storageBucket: "quiz-4994a.firebasestorage.app",
  messagingSenderId: "1010662362942",
  appId: "1:1010662362942:web:ae253a0cbdc5d0b5bba66f"
};

// ==========================================
// 2. Firebase 앱 초기화 및 데이터베이스 연결
// ==========================================
// 위 설정 정보로 Firebase 앱을 시작합니다.
firebase.initializeApp(firebaseConfig);

// 다른 HTML 파일(index.html, join.html, present.html)에서 공통으로 쓸 데이터베이스 변수입니다.
const db = firebase.database();