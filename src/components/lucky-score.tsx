'use client';

import { useEffect, useState } from "react";

// 서버와 클라이언트가 서로 다른 값 생성
// 잘못된 방식(불일치 발생)
// export default function LuckyScore() {
//     return <div>오늘의 행운 : {Math.floor(Math.random()* 100)}</div>;
// }

// 올바른 방식 : useEffect로 클라이언 실행 격리
export default function LuckyScore() {
    // null :  초기값 -> 서버 랜더링 결과 동일 (null)
    const [score, setScore] = useState<number | null>(null);

    useEffect(() => {
        setScore(Math.floor(Math.random() * 100));
    }, []);

    // 초기 랜더링(서버 포함) : null -> '계산 중...' 표시
    // 서버 HTML: <div>계산 중...</div>
    // 클라이언트 초기 : <div>계산 중...</div>  <- 동일
    // useEffect 후 : <div>오늘의 행운 점수 : 42</div>
    if (score === null) return <div>계산 중...</div>;

    return <div>오늘의 행운 숫자 : {score}</div>;
}
