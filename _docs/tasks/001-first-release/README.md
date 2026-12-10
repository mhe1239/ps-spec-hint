# 001 첫 출시 — 역질문 힌트

상태: 서버·화면 구현. 실제 키(NIM super-vl-120b)로 준비 사례 10건 2회 통과. 배포(Vercel+Render+Neon) 완료, PC·휴대폰에서 역질문 동작 확인(verification.md). 실제 사례 5건(코드트리) 검수 완료. 오타 판정 지시문을 좁혀 오탐이 7회 중 1회로 줄었음(verification.md).

[PRD](PRD.md) → [힌트 스펙](specs/hint.md) → [검증](verification.md) → [회고](retrospective.md). 기존 메모 키트 스펙: [behavior.md](specs/behavior.md).

AI 키: `apps/server/.env`의 `NVIDIA_API_KEY=` 뒤에 넣는다(.gitignore 됨). 배포 시 Render 환경변수에 같은 이름으로 넣는다.

다음 일: 배포 서버에 반영됐는지 /health commit으로 확인. 실제1·2 역질문이 수정 방법 지목인지 사람 판단.
