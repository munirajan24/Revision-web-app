# Android Topic Drill Mapping Audit

## Coverage summary

| Measure | Count |
| --- | ---: |
| Android source questions | 196 |
| Android source questions with source answer material | 195 |
| Android source questions without a source answer | 1 |
| Drill MCQs mapped | 196 |
| Unmapped source questions | 0 |
| Duplicate source mappings | 0 |

Each source question has a stable source display ID (`A001`–`A196`) and one drill ID (`android-topic-drill:html-android-NNN`). The drill keeps the source topic path for filtering and traceability. Every MCQ has four choices, one correct choice, and an explanation for every choice.

## Topic-level coverage

| Android topic path | Source questions | Mapped MCQs | Source IDs | Source-answer gaps |
| --- | ---: | ---: | --- | --- |
| Android Basics | 35 | 35 | A001–A035 | — |
| Old Android Java components | 40 | 40 | A036–A075 | — |
| Android Advanced Questions | 5 | 5 | A076–A080 | — |
| Security and data protection | 8 | 8 | A081–A088 | — |
| Jetpack components | 4 | 4 | A089–A092 | — |
| Jetpack components / Work Manager⭐ | 16 | 16 | A093–A108 | — |
| Jetpack components / Other Components | 14 | 14 | A109–A122 | — |
| Jetpack Compose | 16 | 16 | A123–A138 | — |
| Jetpack Compose / Advanced in Compose | 35 | 35 | A139–A173 | — |
| RxJava | 3 | 3 | A174–A176 | — |
| Dependency Injection | 3 | 3 | A177–A179 | — |
| Dependency Injection / Dagger 2 | 4 | 4 | A180–A183 | A180 |
| Dependency Injection / Hilt | 2 | 2 | A184–A185 | — |
| Firebase | 2 | 2 | A186–A187 | — |
| Analytics | 1 | 1 | A188 | — |
| Android Coding | 8 | 8 | A189–A196 | — |
| **Total** | **196** | **196** | **A001–A196** | **A180** |

## Question-quality review

The generated bank was reviewed for incomplete, misleading, or outdated answers and distractors. Selected answers are authored where the source material was incomplete or technically weak (including Android architecture, ADB/DDMS, sensors, deep links, NinePatch, RecyclerView, ProGuard/R8, and Compose). Ambiguous or specialized questions use authored distractors; remaining distractors are selected from the same topic using overlap across question prompts and answer text. Generic blanket fallback choices have been removed.

The generator requires three distinct distractors for every question and fails explicitly if it cannot construct a complete MCQ. Tests cover the one-to-one mapping, option uniqueness, explanations, and representative corrected questions.

## Source-answer gap

`A048` and `A071` have image-only answers in the source HTML. Their MCQs use concise authored text for those concepts so the answer can be read in the drill; the source images remain in the question bank.

`A180` (“Use @Inject for code we own.”) has no answer material in the source HTML. Its drill MCQ is still covered and has an authored answer: use constructor injection for dependencies in code the team owns, and let the dependency-injection framework provide that implementation. The source gap remains explicitly flagged here rather than being represented as a source-provided answer.

## Verification

The focused Android Topic Drill tests pass. They assert the 196-question total, unique one-to-one source IDs, nested topic paths, four distinct options per MCQ, one correct option, non-empty explanations for all options, and targeted correctness checks for previously weak answers. The audit ranges above are contiguous source display IDs and sum to the source count.
