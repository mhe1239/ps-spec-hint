# 검증 기록
상태: 힌트 기능 시험 입력 10건 로컬 확인(실제 6건은 준비된 PS 사례로 대신함). 메모 키트·배포는 미확인.

| 날짜·환경·커밋 | 수용 조건·입력 | 실제 결과·근거 | 남은 것 |
|---|---|---|---|
| 2026-12-10 로컬, NIM super-vl-120b, 커밋 9ec2461 이후 미커밋 | `npm run hint:verify` 10건(실제 대체 6 + 경계 4) 2회 | 2회 모두: 규칙 기준 최종 위반 0/10, 유형(question/check) 일치 10/10, 안전 질문 폴백 1/10(경계2), 1건당 약 1~3초 | ① 실제 사례 6건(근거.md) 원문으로 교체 ② 실제2(나이트) 질문이 "방문 여부 확인"을 직접 언급 — ③ 수정 방법 지목에 가까운지 사람 판단 필요 |
| 2026-12-10 Neon(M14), 커밋 4df10dd | `npm run db:migrate:cloud --prefix apps/server` (.env.cloud.local, 미커밋) | `적용: 001_records.sql`·`마이그레이션 완료`. 조회: 표 records·schema_migrations, records 열 id bigint·body text·created_at timestamptz, 적용 기록 001_records.sql 1건, records 0행(로컬 메모는 복사되지 않음) | Neon 대시보드 캡처는 직접 |

로컬·배포 결과를 구분한다. 검증 스크립트는 메모를 실제 추가한다. 원래 데이터는 삭제하지 않는다.
