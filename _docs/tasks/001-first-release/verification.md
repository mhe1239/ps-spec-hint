# 검증 기록
상태: 서버·화면 구현. 배포 API·화면·휴대폰 확인. 실제 사례 5건(코드트리) 검수, 오타 판정 지시문 수정 후 오탐 7회 중 1회.

| 날짜·환경·커밋 | 수용 조건·입력 | 실제 결과·근거 | 남은 것 |
|---|---|---|---|
| 2026-12-10 로컬, NIM super-vl-120b, 커밋 9ec2461 이후 미커밋 | `npm run hint:verify` 10건(실제 대체 6 + 경계 4) 2회 | 2회 모두: 규칙 기준 최종 위반 0/10, 유형(question/check) 일치 10/10, 안전 질문 폴백 1/10(경계2), 1건당 약 1~3초 | ① 실제 사례 6건(근거.md) 원문으로 교체 ② 실제2(나이트) 질문이 "방문 여부 확인"을 직접 언급 — ③ 수정 방법 지목에 가까운지 사람 판단 필요 |
| 2026-12-11 로컬, NIM super-vl-120b, dfffa85 이후 | `npm run hint:verify` 10건(실제 5: 코드트리 자동차 단일 거래·흰검 칠하기·왔다 갔던 구역 2·top K 숫자·가장 가까운 점 + 대체 1 + 경계 4) 2회 | 2회 같음: 최종 위반 0/10, 유형 불일치 2/10, 폴백 1/10(경계2). **실제3·실제4가 TYPO로 판정돼 check 반환** — g++ -fsyntax-only로 둘 다 컴파일됨을 확인(오탐). 실제5는 원본 `pq.top!=` 괄호 누락으로 컴파일 안 됨 → check 기대대로 | ① 오타 판정 오탐 처리 방법 결정 ② 실제1·2 역질문이 수정 방법 지목인지 사람 판단 ③ 대체6 원문 없음 |
| 2026-12-11 로컬, NIM super-vl-120b, 0495f90 이후 | TYPO_PROMPT를 "g++ 등에서 컴파일·구문 오류로 거부될 때만 TYPO, 실행 중 오류·논리 오류·애매하면 OK"로 좁힌 뒤 `npm run hint:verify` 2회 + 실제3~5 오타 판정만 5회 반복 | verify 1회차: 불일치 1/10(실제3 TYPO), 2회차: 불일치 0/10. 두 회 모두 최종 위반 0/10, 폴백 1/10(경계2). 반복: 실제3 OK 5/5, 실제4 OK 5/5, 실제5 TYPO 5/5. temperature 0에서도 판정이 가끔 흔들림 | ① 실제3 오탐이 드물게 남음(7회 중 1회) ② 배포 서버 반영 확인 ③ 실제1·2 역질문 사람 판단 |
| 2026-12-10 Neon(M14), 커밋 4df10dd | `npm run db:migrate:cloud --prefix apps/server` (.env.cloud.local, 미커밋) | `적용: 001_records.sql`·`마이그레이션 완료`. 조회: 표 records·schema_migrations, records 열 id bigint·body text·created_at timestamptz, 적용 기록 001_records.sql 1건, records 0행(로컬 메모는 복사되지 않음) | Neon 대시보드 캡처는 직접 |
| 2026-12-10 배포 Render(/health commit b16a08b)+Vercel(ps-spec-hint-4orh)+Neon | ① Vercel 화면 브라우저 접속 ② Vercel Origin으로 GET·preflight ③ 공개 /api/hint 1건(합 오버플로 사례) | ① release min-length-2, 상태바 서버 응답함·DB Neon 연결됨. 키 넣기 전 역질문 → "서버에 AI 키가 설정되지 않았습니다" ② ACAO가 Vercel 주소로 옴 ③ 키 넣은 뒤 200, 약 6초, question "지금 고른 자료형이 모든 입력의 합을 담을 수 있다고 확신하나요?" | 키 넣은 뒤 Vercel 화면에서 역질문·휴대폰 확인, 좁은 화면에서 상태바가 버튼을 가리는지 |

로컬·배포 결과를 구분한다. 검증 스크립트는 메모를 실제 추가한다. 원래 데이터는 삭제하지 않는다.
