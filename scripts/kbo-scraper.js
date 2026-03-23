const puppeteer = require('puppeteer');
const admin = require('firebase-admin');

const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

const db = admin.firestore();

async function scrapeKBO() {
  const browser = await puppeteer.launch({
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  const page = await browser.newPage();
  
  // KBO 일정 페이지 접속
  await page.goto('https://www.koreabaseball.com/Schedule/Schedule.aspx', {
    waitUntil: 'networkidle2',
  });

  // 콘솔에서 검증된 데이터 추출 로직 적용
  const matches = await page.evaluate(() => {
    const rows = Array.from(document.querySelectorAll('#tblScheduleList tbody tr'));
    let currentDate = '';
    
    return rows.map(row => {
      // 1. 날짜 처리 (rowspan 대응)
      const dayElement = row.querySelector('.day');
      if (dayElement) {
        currentDate = dayElement.innerText.trim(); // "03.23(월)"
      }
      
      const playTd = row.querySelector('.play');
      if (!playTd) return null;

      // 2. 팀명 및 스코어 분리 추출
      const teams = playTd.querySelectorAll('span:not(.win):not(.lose)');
      const scores = playTd.querySelectorAll('em span');
      
      const awayTeam = teams[0]?.innerText.trim() || "";
      const homeTeam = teams[1]?.innerText.trim() || "";
      
      let awayScore = "";
      let homeScore = "";
      
      // 점수가 기록된 경우 (최소 "팀 VS 팀" 구조 확인)
      if (scores.length >= 3) {
        awayScore = scores[0].innerText.trim();
        homeScore = scores[2].innerText.trim();
      }

      const time = row.querySelector('.time')?.innerText.trim();
      const stadium = row.querySelector('.stadium')?.innerText.trim();
      
      return {
        date: currentDate,
        time,
        awayTeam,
        homeTeam,
        awayScore,
        homeScore,
        stadium,
        updatedAt: new Date().toISOString()
      };
    }).filter(m => m && m.awayTeam && m.homeTeam);
  });

  // Firestore에 저장
  const batch = db.batch();
  matches.forEach(match => {
    // 문서 ID를 '2026_03.23(월)_원정팀_홈팀' 형태로 만들어 중복 방지
    const docId = `2026_${match.date}_${match.awayTeam}_${match.homeTeam}`;
    const docRef = db.collection('kbo_matches').doc(docId);
    
    // merge: true를 사용하면 기존 데이터가 있어도 덮어쓰지 않고 변경된 필드(점수 등)만 업데이트함
    batch.set(docRef, match, { merge: true });
  });

  await batch.commit();
  console.log(`✅ ${new Date().toLocaleString()}: ${matches.length} matches updated in Firestore.`);
  await browser.close();
}

scrapeKBO().catch(console.error);