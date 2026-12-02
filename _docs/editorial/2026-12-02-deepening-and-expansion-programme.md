---
title: Wave 2 Deepening and Expansion Programme
docType: plan
scope: repo
status: active
owner: knowledge-base
language: zh-CN
related:
  - ../editorial-protocol.md
  - ../lca-book-goal.md
  - ../reader-publication-contract.md
  - third-party-blind-review-template.md
---

# 《生命周期评价的前世今生》第二阶段深化与扩展总计划（Wave 2，2026-12-02 批准）

## 0. 承接基线与目标

- **批准日期**：`2026-12-02`（总协调 Issue：`tiangong-lca/knowledge-base#9`，立项包：`#378`）
- **子仓基线（`tiangong-lca/knowledge-base` `main`）**：`6e8b5f572ba9e5007677a6c1bfd2f31a947b0699`（在 Wave 1 阶段 0–5 与 OPT-1/2/3 及 SEO Wave 0/2 合并后：8 部 40 篇正文、10 份附录 A–J、A10 争议与缺口专页、`1,257` 条规范论述、`370/370` 来源发现覆盖、`261` 条选读、`129` 个本地化内容页、`asset:reader-css` 逐字节一致）
- **根仓基线（`tiangong-lca/workspace` `main`）**：`1e4d3ba1d9da0db5e585e851772e6c2f15855dea`（钉扎 `knowledge-base` 于 `6e8b5f57`）

### 已确认用户决策（2026-12-02）

1. **塑料污染与微塑料（`W2-2.3`）**：作为**独立大节**深度融入第四部 `/docs/book/resources-land-and-biodiversity`（《资源、土地与生物多样性》），并同步更新 A10 争议页（`/zh/controversies/`、`/en/controversies/`）与附录 G 覆盖矩阵，不单拆新章。
2. **第三方桌面 App 盲审操作边界**：引入本机 **`DeepSeek Harness.app`（`DeepSeek V4.1 Flash Max`，完全权限）** 与 **`ChatGPT.app`（Codex 模式，`GPT-6.2 Astra High`，Full access）** 打开同一书稿工作目录执行上下文严格隔离的只读盲审，允许使用 `agent-desktop --headed` 物理输入；若界面出现首次目录绑定、模型切换、登录、验证码或系统授权弹窗，立即暂停请用户确认后再继续，绝不降级模型或跳过盲审。
3. **沿用全部既有原则**：无全书规模上限（按内容组织，不出现 1–2 章的部）；**每次变动中英同步且意义层对应（§2.17）**——同一 PR 同步交付 `content/docs/**` 与 `content-en/docs/**`、`knowledge/catalog.json` 与 `knowledge/editions/en/{claims,bibliography}.json`、`knowledge/editions/alignment.json` 及 `config/editions/en/**`；公开交付态零过程痕迹（§2.15）；整合修订优先于追加（§2.16）；不购置付费 ISO/CEN/GB 标准原文，仅以网络公开可得一手资料为基础并诚实标明未查阅边界；不伪造数字、SHA-256 或 PDF 页码索引；保持 `scientificApproval: false`、`externalHumanExpertReview: false`、`realReaderTrial: false`；不触碰旧案例哈希锁与编译后 CSS 资产哈希（`asset:reader-css`）。

---

## 1. 目标目录结构（8 部 44 章 + 13 份附录，双语同步）

下文引用既有章节一律使用**稳定路由路径**（避免后续重排号失效）：

| 部 | 中文部名 | English Part Title | 本轮变化（★ 新增双语章，▲ 显著补厚，● 脉络整合） | 终态章数 |
| --- | --- | --- | --- | :---: |
| 一 | 问题的来源 | Where the Questions Came From | ▲`/docs/book/integrative-ambitions`（扩写末端治理→负担转移、能量分析/工业代谢与欧美双线早期起源）· `/docs/book/early-container-comparisons` · `/docs/book/framework-responsibilities` · ●`/docs/book/standardization-and-institutionalization`（补欧美双线起源与中国脉络锚点） | 4 |
| 二 | 服务与清单 | Services and Inventories | `/docs/book/goal-and-scope` · ▲`/docs/book/service-and-reference`（寿命/退化/多功能/营养 nLCA/数字服务） · ▲`/docs/book/inventory-calculation`（矩阵求逆与工程直觉） · `/docs/book/exchange-semantics-and-conversion` · `/docs/book/inventory-boundary-and-hybrid` | 5 |
| 三 | 负担分配与供给变化 | Sharing Burdens, Shifting Supply | `/docs/book/joint-production` · `/docs/book/market-boundaries-and-response` · `/docs/book/electricity-service-and-response` · `/docs/book/recycling-chains-and-accounting` | 4 |
| 四 | 环境后果 | Environmental Consequences | `/docs/book/midpoint-endpoint-value-choices` · `/docs/book/climate-equivalence` · ★**`/docs/book/biogenic-carbon-luc-and-cdr`**（生物源碳、土地变化与碳移除） · `/docs/book/ozone-and-ionizing-radiation` · `/docs/book/acidification-and-nutrient-pathways` · `/docs/book/particulate-emissions-and-health` · `/docs/book/water-scarcity-and-reference` · ▲`/docs/book/usetox-pathways-and-boundaries`（室内近场暴露/农药飘移/金属形态/PFAS） · ▲`/docs/book/resources-land-and-biodiversity`（★独立大节深度融入塑料污染、海洋垃圾与微塑料） | 9 |
| 五 | 尺度与取舍 | Scales and Trade-offs | `/docs/book/ecological-scarcity-and-targets` · ●`/docs/book/localization-evidence-and-denominators`（贯通中国本土脉络） · ▲`/docs/book/future-technology-and-context`（pLCA / TRL 放大 / IAM 与 `premise`） · ★**`/docs/book/absolute-sustainability-and-sharing-principles`**（地球边界与绝对可持续性） · `/docs/book/lime-preferences-and-damage-weights` · `/docs/book/social-assessment-objects-and-meaning` · `/docs/book/cost-perspectives-and-sustainability-combination` | 7 |
| 六 | 数据基础设施与证据 | Data Infrastructure and Evidence | ●`/docs/book/lca-database-landscape-and-history`（联动新算例 `system-model-trio-v1`） · `/docs/book/elementary-flows-and-lcia-coupling` · `/docs/book/exchange-formats-and-interoperability-governance` · `/docs/book/data-applicability` · `/docs/book/uncertainty-and-variability` · `/docs/book/data-quality-and-probability` | 6 |
| 七 | 规则与声明 | Rules and Declarations | `/docs/book/product-footprint-rules-and-practice` · `/docs/book/epds-and-sector-rules` · ★**`/docs/book/market-instruments-mass-balance-and-offsets`**（绿色声明、市场法与质量平衡账本） · `/docs/book/review-verification-and-assurance` · ●`/docs/book/lca-results-in-policy`（联动中国碳足迹与国际贸易） | 5 |
| 八 | 比较与判断 | Comparison and Judgment | `/docs/book/wall-service-to-comparison` · `/docs/book/interpretation-and-limits` · ★**`/docs/book/high-stakes-sector-deep-dives`**（当代高冲突行业的建模深水区） · `/docs/book/revisable-judgment` | 4 |

**新增双语附录与独立可复算模块（接续附录 A–J，中英同步交付 `content/docs/appendices/**`、`content-en/docs/appendices/**`、`knowledge/cases/*-v1.json` + `knowledge/cases/*-v1.publication.json` 及 `config/revisions/` 声明）：**
- **附录 K**（`/docs/appendices/system-model-matrix-comparison`）：《三套系统模型的微型矩阵对照复算》 / *Worked Matrix Comparison of Three System Models*（绑定 `knowledge/cases/system-model-trio-v1.json` 与 `system-model-trio-v1.publication.json`）
- **附录 L**（`/docs/appendices/biogenic-carbon-accounting-check`）：《生物源碳三种记账口径的数值对照复算》 / *Worked Comparison of Three Biogenic Carbon Accounting Conventions*（绑定 `knowledge/cases/biogenic-carbon-accounting-v1.json` 与 `biogenic-carbon-accounting-v1.publication.json`）
- **附录 M**（`/docs/appendices/modeling-pitfalls-and-counterexamples`）：《LCA 建模高频误区与可复算反例清单》 / *Common LCA Modeling Pitfalls and Reproducible Counterexamples*

---

## 2. 分阶段工作包（Stages 0–5，共 14 个独立交付包）

每包均在同一 PR 中完成**中文主层 + 英文对等层（`content-en/docs/**`、`knowledge/editions/en/**`、`knowledge/editions/alignment.json`、`config/editions/en/**`）+ `config/revisions/` 可逆修订登记 + 盲审证据归档**。

### 阶段 0：协议落盘与第三方 App 盲审链路就绪（1 包）
- **`W2-0.1`**（`#378`）：本计划入库；`_docs/editorial-protocol.md` 登记上下文隔离第三方桌面 App 盲审协议（含路径限定 diff、审前/审后工作树 SHA-256 校验、审阅冻结与渲染正文/源码分层审查）；建立 `_docs/editorial/third-party-blind-review-template.md` 中立模板；完成 `DeepSeek Harness.app`（`DeepSeek V4.1 Flash Max`）与 `ChatGPT.app`（Codex 模式，`GPT-6.2 Astra High`）的双路只读盲审冒烟与阻断项修复复验；在 `#9` 登记启动。

### 阶段 1：补厚 5 篇偏薄基石章节与早期学科双线起源（3 包）
- **`W2-1.1`**：双语深化 `/docs/book/integrative-ambitions`（`791 → ~3,000 字`）并联动补齐 1960s–1980s 欧美双线早期起源（英国 Boustead 1972、瑞士 EMPA/BUWAL 1984 生态平衡与临界体积法、德国 UBA/瑞典流派 vs 美国 MRI/REPA 传统，合理衔接 `/docs/book/standardization-and-institutionalization`、`/docs/appendices/lca-timeline` 与 `/docs/history`）。评审：`DeepSeek Harness` 盲审 + 内部来源审计。
- **`W2-1.2`**：双语深化 `/docs/book/service-and-reference`（`1,579 → ~2,800 字`）与 `/docs/book/inventory-calculation`（`1,592 → ~2,800 字`）。评审：`DeepSeek Harness` 盲审 + 内部来源审计。
- **`W2-1.3`**：双语深化 `/docs/book/usetox-pathways-and-boundaries`（`1,815 → ~3,200 字`）与 `/docs/book/future-technology-and-context`（`1,698 → ~3,400 字`，含 pLCA / TRL 放大 / IAM 与 `premise`）。评审：**双 App 交叉盲审** + 内部来源审计。

### 阶段 2：5 个当代高冲突硬核专题 + 中国脉络贯通（5 包）
- **`W2-2.1`**：第四部新增双语章节 `/docs/book/biogenic-carbon-luc-and-cdr`（《生物源碳、土地变化与碳移除》 / *Biogenic Carbon, Land-Use Change, and Carbon Removal*），同步更新 `config/reader-numbering.json`、`config/editions/en/**`、`knowledge/editions/alignment.json` 与 `config/revisions/`。评审：**双 App 交叉盲审** + 内部来源审计。
- **`W2-2.2`**：第五部新增双语章节 `/docs/book/absolute-sustainability-and-sharing-principles`（《地球边界与绝对可持续性》 / *Planetary Boundaries and Absolute Sustainability*），同步中英编号与 `alignment.json`。评审：**双 App 交叉盲审** + 内部来源审计。
- **`W2-2.3`**：在 `/docs/book/resources-land-and-biodiversity`（中英同步）中深度融入独立大节“塑料污染、海洋垃圾与微塑料”（环境泄漏率失明、MarILCA 宏/微塑料归趋与效应路径及边界），并同步更新双语 A10 争议页与附录 G。评审：**双 App 交叉盲审** + 内部来源审计。
- **`W2-2.4`**：第七部新增双语章节 `/docs/book/market-instruments-mass-balance-and-offsets`（《绿色声明、市场法与质量平衡账本》 / *Green Claims, Market-Based Accounting, and Mass Balance*），同步中英编号与 `alignment.json`。评审：**双 App 交叉盲审** + 内部来源审计。
- **`W2-2.5`**：第八部新增双语章节 `/docs/book/high-stakes-sector-deep-dives`（《当代高冲突行业的建模深水区》 / *High-Stakes Sectors Where LCA Models Diverge*：动力电池与梯次利用 / 建筑全周期碳 EN 15978 模块 A–D / AI 算力中心与半导体），并双语贯通中国与东亚 LCA 发展脉络（联动 `/docs/book/standardization-and-institutionalization`、`/docs/book/localization-evidence-and-denominators`、`/docs/book/lca-results-in-policy` 与大事记）。评审：**双 App 交叉盲审** + 内部来源审计。

### 阶段 3：2 组标志性可复算数值演示 + 实战排雷附录（3 包）
- **`W2-3.1`**：新建独立可复算案例 `knowledge/cases/system-model-trio-v1.json` 与配对发布闭包 `knowledge/cases/system-model-trio-v1.publication.json`、确定性矩阵求解与 `case-publication` 校验测试、`config/revisions/` 登记，以及中英双语**附录 K**（`/docs/appendices/system-model-matrix-comparison`），并在 `/docs/book/lca-database-landscape-and-history`（现行第 28 章）双语嵌入核心结论与链接（明示虚构教学输入，零触碰旧案例哈希锁）。评审：**双 App 交叉数学/逻辑盲审**。
- **`W2-3.2`**：新建独立可复算案例 `knowledge/cases/biogenic-carbon-accounting-v1.json` 与配对发布闭包 `knowledge/cases/biogenic-carbon-accounting-v1.publication.json`、确定性积分与 `case-publication` 校验测试、`config/revisions/` 登记，以及中英双语**附录 L**（`/docs/appendices/biogenic-carbon-accounting-check`），并在 `/docs/book/biogenic-carbon-luc-and-cdr` 双语嵌入核心结论与链接（明示教学参数假设，零触碰 `climate-metrics-v1.json` 哈希锁）。评审：**双 App 交叉数学/逻辑盲审**。
- **`W2-3.3`**：新增中英双语**附录 M**（`/docs/appendices/modeling-pitfalls-and-counterexamples`：《LCA 建模高频误区与可复算反例清单》 / *Common LCA Modeling Pitfalls and Reproducible Counterexamples*），覆盖 12–15 类高发误区并反向锚定正文与算例。评审：**双 App 交叉盲审** + 内部交叉链接校验。

### 阶段 4：全站双语联动与研究台账 100% 同步（1 包）
- **`W2-4.1`**：中英同步更新 `config/reader-numbering.json`、`config/editions/en/**`、部首导语、阅读导论、双语全书导览与阅读路线（`config/reader-guide.json` 与 `config/editions/en/reader-guide.json`）、双语附录 F–J、大事记、A10、`knowledge/research/{literature-map,readings}.json`（保持 `100%` 来源发现覆盖与真实非 PDF `web-sections` 绑定）、`knowledge/editions/en/bibliography.json`、`#writing-note` 与 `/changes/` 中英读者摘要，确保 `reader-bilingual-parity.mjs` 0 错误 / 0 例外且 `asset:reader-css` 逐字节不变。评审：内部工程与双语审计 + `DeepSeek Harness` 抽检。

### 阶段 5：跨模型双 App 全书终审、线上核验与总收口（1 包）
- **`W2-5.1`**：在全新隔离会话中分别使用 `DeepSeek Harness.app`（中文全书连贯性、术语、中国脉络与逻辑缝合）与 `ChatGPT.app`（Codex 模式，英文全书地道度、国际学术严谨度、争议中立性与中英意义等值）完成终审，修复阻断项并做同通道隔离复验，执行全站自动化终验、根仓精确集成、`Integration: Done` 对账、EdgeOne `matched: true` 核验，并在 `#9` 发布 Wave 2 完整收口报告。
