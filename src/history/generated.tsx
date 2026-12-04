// Generated from docs/integrated-history.md. Do not edit.
export type Language = "ko" | "en" | "ja";
const entries = [
  {
    "id": "E001",
    "url": "https://github.com/hslcrb/LabelStudio/commit/b1171aae1d204f76a3866bd96006e6fa88820b0a",
    "ko": [
      "출발점과 제품 정체성",
      "2026-08-16 Vite 초기 설정에서 출발했다. 이 저장소의 LabelStudio는 디자인 문서 편집기이며 동명의 머신러닝 데이터 어노테이션 제품을 구현한다는 근거는 없다. 초기 사용자의 구체적 동기와 개별 기여 분담은 확인되지 않았다."
    ],
    "en": [
      "Origin and product identity",
      "The project began with a Vite scaffold on 2026-08-16. This repository's LabelStudio is a design-document editor; there is no evidence that it implements the similarly named machine-learning annotation product. The initial user's specific motivation and individual contribution breakdown are unverified."
    ],
    "ja": [
      "出発点と製品の位置づけ",
      "2026-08-16 に Vite の初期構成から始まった。このリポジトリの LabelStudio はデザイン文書エディターであり、同名の機械学習データアノテーション製品を実装する根拠はない。当初の利用者の具体的な動機と個別の貢献分担は未確認である。"
    ]
  },
  {
    "id": "E002",
    "url": "https://github.com/hslcrb/LabelStudio/blob/5b6f80fc41ac8119568ed571caed781c4c853129/src/lib/zip.ts",
    "ko": [
      "로컬 파일과 데이터 형식",
      "parseFigBuffer는 fflate로 ZIP을 풀고 .fig.json 또는 하위 경로의 해당 이름을 찾아 JSON과 document 존재를 검사한다. serializeFigDocument는 추가 파일과 문서를 ZIP으로 묶고 다운로드는 명시적으로 실행한다. 이는 해당 JSON 기반 형식에 대한 지원이지 모든 Figma 네이티브 파일의 호환 보증이 아니다. 스키마의 완전한 검증과 대형 아카이브 방어는 별도 과제다."
    ],
    "en": [
      "Local files and data format",
      "parseFigBuffer uses fflate to unzip, find .fig.json or a nested entry with that name, and check JSON and document presence. serializeFigDocument combines extra files and the document in a ZIP, with an explicit download action. This supports that JSON-based format, not guaranteed compatibility with every native Figma file. Full schema validation and large-archive protection remain separate tasks."
    ],
    "ja": [
      "ローカルファイルとデータ形式",
      "parseFigBuffer は fflate で ZIP を展開し、.fig.json または下位パスの同名ファイルを探して JSON と document の存在を確認する。serializeFigDocument は追加ファイルと文書を ZIP にまとめ、明示操作でダウンロードする。この JSON 形式の対応であり、すべてのネイティブ Figma ファイルとの互換性保証ではない。完全なスキーマ検証と大規模アーカイブ対策は別課題である。"
    ]
  },
  {
    "id": "E003",
    "url": "https://github.com/hslcrb/LabelStudio/blob/5b6f80fc41ac8119568ed571caed781c4c853129/src/App.tsx",
    "ko": [
      "편집 워크플로와 라벨의 의미",
      "빈 보드, 샘플 또는 .fig 파일을 열고 Design, Media, Code 모드와 레이어·인스펙터·캔버스를 사용한다. 키보드 이동, 선택, 삭제, 복제, undo/redo 및 미리보기 동작은 코드에 연결되어 있다. 여기서 라벨은 문서 노드의 속성과 디자인 메타데이터이며 데이터셋 태스크 할당이나 정답 검수 워크플로는 확인되지 않았다."
    ],
    "en": [
      "Editing workflow and the meaning of labels",
      "Open a blank board, sample or .fig file and use Design, Media and Code modes with layers, inspector and canvas. Keyboard movement, selection, deletion, duplication, undo/redo and preview have code bindings. Labels here refer to document node properties and design metadata; dataset task assignment or ground-truth review workflows were not verified."
    ],
    "ja": [
      "編集フローとラベルの意味",
      "空のボード、サンプル、または .fig ファイルを開き、Design、Media、Code モードとレイヤー、インスペクター、キャンバスを使用する。キーボード移動、選択、削除、複製、undo/redo とプレビューはコードに接続されている。ここでのラベルは文書ノードの属性とデザインメタデータを指し、データセットのタスク割当や正解レビューのフローは確認されていない。"
    ]
  },
  {
    "id": "E004",
    "url": "https://github.com/hslcrb/LabelStudio/blob/5b6f80fc41ac8119568ed571caed781c4c853129/src/types/design.ts",
    "ko": [
      "디자인에서 코드로 이어지는 모델",
      "LabelPath는 점과 상대 핸들, LabelMedia는 assetId와 crop 및 비파괴 보정값을 정의한다. DesignToken, CodeComponentBinding, PrototypeInteraction과 HandoffReport는 디자인과 구현의 경계를 명시한다. 원본 보존과 생성 코드의 재현성은 별도 검증해야 한다. 라임과 차콜 토큰은 제품 UI의 스타일과 문서 토큰을 구분하는 근거다."
    ],
    "en": [
      "A model connecting design to code",
      "LabelPath defines points and relative handles; LabelMedia defines assetId, crop and non-destructive adjustment values. DesignToken, CodeComponentBinding, PrototypeInteraction and HandoffReport express the boundary between design and implementation. Source preservation and reproducibility of generated code require separate verification. Lime and charcoal tokens provide evidence for distinguishing product UI styling from document tokens."
    ],
    "ja": [
      "デザインからコードにつながるモデル",
      "LabelPath は点と相対ハンドル、LabelMedia は assetId、crop、非破壊補正値を定義する。DesignToken、CodeComponentBinding、PrototypeInteraction、HandoffReport はデザインと実装の境界を表す。原本保存と生成コードの再現性は別途検証が必要である。ライムとチャコールのトークンは製品 UI と文書トークンを区別する根拠となる。"
    ]
  },
  {
    "id": "E005",
    "url": "https://github.com/hslcrb/LabelStudio/commit/541fd4b670650960bf21841ab837fed72866d062",
    "ko": [
      "데스크톱 경계",
      "2026-08-16 Electron 래퍼가 추가되었다. BrowserWindow의 contextIsolation은 true, nodeIntegration은 false, sandbox는 true로 설정되어 있다. 이 정적 확인은 Electron 전체 보안이나 설치 패키지 동작을 검증한 결과가 아니다."
    ],
    "en": [
      "Desktop boundary",
      "An Electron wrapper was added on 2026-08-16. BrowserWindow sets contextIsolation to true, nodeIntegration to false, and sandbox to true. This static observation does not verify overall Electron security or installer behavior."
    ],
    "ja": [
      "デスクトップの境界",
      "2026-08-16 に Electron ラッパーが追加された。BrowserWindow は contextIsolation を true、nodeIntegration を false、sandbox を true に設定する。この静的確認は Electron 全体の安全性やインストーラーの動作を検証した結果ではない。"
    ]
  },
  {
    "id": "E006",
    "url": "https://github.com/hslcrb/LabelStudio/commit/5b6f80fc41ac8119568ed571caed781c4c853129",
    "ko": [
      "1.1.0 확장과 기술적 선택",
      "2026-08-18 커밋은 Electron 제목 FigEdit를 LabelStudio로 바꾸고 미디어·코드 핸드오프·실시간 협업용 도메인과 인프라 파일을 추가했다. README는 HTML, React, CSS, 토큰, JSON 매니페스트를 포함한 핸드오프 ZIP을 설명한다. 단일 문서 모델로 편집과 내보내기를 연결하는 방향은 관찰 가능한 설계이며, 실제 내보내기 품질이나 외부 기여는 아직 검증하지 않았다."
    ],
    "en": [
      "1.1.0 expansion and technical choices",
      "The 2026-08-18 commit renamed the Electron title from FigEdit to LabelStudio and added domain and infrastructure files for media, code handoff and realtime collaboration. The README describes a handoff ZIP containing HTML, React, CSS, tokens and a JSON manifest. Connecting editing and export through one document model is an observable design direction; actual export quality and external contributions remain unverified."
    ],
    "ja": [
      "1.1.0 の拡張と技術選択",
      "2026-08-18 のコミットは Electron のタイトルを FigEdit から LabelStudio に変更し、メディア、コードハンドオフ、リアルタイム協業用のドメインとインフラのファイルを追加した。README は HTML、React、CSS、トークン、JSON マニフェストを含むハンドオフ ZIP を説明する。単一の文書モデルで編集と出力をつなぐ方針は観察できるが、実際の出力品質と外部の貢献は未検証である。"
    ]
  },
  {
    "id": "E007",
    "url": "https://github.com/hslcrb/LabelStudio/blob/5b6f80fc41ac8119568ed571caed781c4c853129/server/index.ts",
    "ko": [
      "권한과 로컬 우선의 한계",
      "협업 서버는 메모리의 방별 문서 스냅샷을 사용한다. 인증과 역할 기반 접근 통제는 현재 구현에서 확인되지 않는다. CORS 설정은 인증을 대신하지 않으며 Figma Cloud 토큰은 서버 환경에만 둔다. 로컬 파일 편집과 네트워크 동기화는 다른 신뢰 경계다. 외부 공개 전 인증, 인가, 영속성, 요청 제한 및 감사가 필요하다."
    ],
    "en": [
      "Permissions and local-first limits",
      "The collaboration server uses in-memory per-room document snapshots. Authentication and role-based access controls are not present in the inspected implementation. CORS is not authentication, and the Figma Cloud token belongs only in the server environment. Local file editing and network synchronization have different trust boundaries. Authentication, authorization, persistence, rate limits and auditing are necessary before public deployment."
    ],
    "ja": [
      "権限とローカル優先の限界",
      "協業サーバーはメモリ上のルーム別文書スナップショットを使用する。確認した実装には認証とロールベースのアクセス制御が存在しない。CORS は認証の代わりではなく、Figma Cloud トークンはサーバー環境のみに置く。ローカル編集とネットワーク同期は異なる信頼境界である。公開運用前に認証、認可、永続化、リクエスト制限、監査が必要である。"
    ]
  },
  {
    "id": "E008",
    "url": "https://github.com/hslcrb/LabelStudio/blob/5b6f80fc41ac8119568ed571caed781c4c853129/src/domain/domain.test.ts",
    "ko": [
      "시험과 다음 단계",
      "기존 테스트에는 세션의 undo/redo, 레이아웃, 핸드오프, 경로 및 미디어 모델 시험이 있다. ZIP round-trip 시험도 존재하지만 이 조사에서는 제품 테스트를 실행하지 못했다. 원본 main은 15개 커밋이 확인되었으며 모든 부모별 diff와 시각 자산의 의미 검토는 미완료다. 다음 단계는 깨끗한 checkout에서 설치, 빌드, 테스트와 문서·편집기 화면 회귀를 재현하는 것이다."
    ],
    "en": [
      "Tests and next steps",
      "Existing tests cover session undo/redo, layout, handoff, paths and the media model. ZIP round-trip tests also exist, but product tests were not run in this investigation. The original main history contains 15 observed commits; semantic review of every parent diff and visual asset remains incomplete. Next, reproduce installation, build, tests and documentation/editor visual regression in a clean checkout."
    ],
    "ja": [
      "試験と次の段階",
      "既存テストはセッションの undo/redo、レイアウト、ハンドオフ、パス、メディアモデルを対象とする。ZIP の往復テストも存在するが、本調査では製品テストを実行できていない。元の main で 15 件のコミットを確認したが、全親差分と視覚資産の意味的レビューは未完了である。次にクリーンな checkout でインストール、ビルド、テスト、文書とエディターの画面回帰を再現する。"
    ]
  }
] as const;
export function HistoryContent({ lang }: { lang: Language }) {
  return <>{entries.map(entry => <section key={entry.id} aria-labelledby={entry.id} lang={lang}><h2 id={entry.id}>{entry[lang][0]}</h2>{entry[lang].slice(1).map((paragraph, index) => <p key={index}>{paragraph}</p>)}<a href={entry.url} target="_blank" rel="noreferrer noopener">{entry.id} · GitHub</a></section>)}</>;
}
