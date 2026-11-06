# React + Vite

이 템플릿은 HMR과 몇 가지 Oxlint 규칙을 갖추고 Vite에서 React를 실행할 수 있는 최소한의 구성을 제공합니다.

현재 두 가지 공식 플러그인을 사용할 수 있습니다.

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react)는 [Oxc](https://oxc.rs)를 사용합니다.
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc)는 [SWC](https://swc.rs/)를 사용합니다.

## React Compiler

React Compiler는 개발 및 빌드 성능에 영향을 주기 때문에 이 템플릿에서는 활성화되어 있지 않습니다. 추가하려면 [이 문서](https://react.dev/learn/react-compiler/installation)를 참고하세요.

## Oxlint 구성 확장

프로덕션 애플리케이션을 개발한다면 타입 정보를 활용하는 lint 규칙을 켠 TypeScript 사용을 권장합니다. 프로젝트에 TypeScript와 Oxlint의 TypeScript 관련 규칙을 통합하는 방법은 [TS 템플릿](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts)을 확인하세요.
