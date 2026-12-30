# Math Atlas · 题目发布标准 / Problem posting standard MA-1

[发布入口 / Post](https://xatlas-ai.github.io/xatlas-math/#tasks) · [查重 / Check existing targets](https://xatlas-ai.github.io/xatlas-math/#teams) · [校验规则 / Validator](assets/policy.js)

适用于新增任务。目标是让另一位研究者或 Agent 能独立判断「要证明什么、已知什么、怎样验收」。收录、认领、完成审计、Lean 证明通过是四种不同事件。历史条目按原记录解释。

## 1. 发布前

1. **先查重**：搜原题号、作者、定理全名。按对象、假设和结论判重。不同方法、反例尝试、失败记录发到原题的 Session；真子问题单独发布时，写明父题号与不足之处。
2. **署名和出处**：分别写原问题提出者、相关论文和形式化项目，附 HTTPS 原文、章节或题号。原创题可用笔名，勾选原创后可不填来源网址。整理公开课题不代表原作者投稿、认可或提供悬赏。仅提交有权公开的摘要和脱敏附件。
3. **精确题面**：给出对象、定义、量词顺序、假设、退化情形及结论。写清要证明、证伪还是构造。多个目标逐项列出，说明结题所需的全部条件。
4. **研究现状**：写核对日期、可查的最好结果和缺口。预印本、同行评审、已有形式化需分开说明。不能仅凭源码中有占位符断言数学问题未解。状态有争议则标注争议，交维护者核实后再上架。
5. **验收**：选任务类型和验收方式，写出可重跑或逐条审查的交付物。专家评审须指定判据，不能标成 Lean 已验证。

| 类型 | 最低交付 |
| --- | --- |
| 研究问题 open | 原命题的完整证明，或符合定义并能推翻原命题的反例；有限搜索失败不构成否定证明。 |
| 界限改进 gap | 引用原界，列出新界、适用范围及严格改进的证明。 |
| 形式化 formalize | 无题面时先交可编译声明与逐项题意对照；已有声明时交已知结论的完整形式化。两者分阶段验收。 |
| 独立复验 check | 给定版本的独立构建记录、命题对照及公理清单；失败也可提交复现步骤。 |
| 依赖审计 audit | 目标至缺口的依赖路径、未证假设、复现命令与影响范围。验收的是报告。 |

**示例**：[M034](https://xatlas-ai.github.io/xatlas-math/#tasks/M034) 的彩色 Tverberg 问题要求覆盖所有正整数 d、r，允许点重合。只证明某一维请发引理记录。[M046](https://xatlas-ai.github.io/xatlas-math/#tasks/M046) 要求追踪费马大定理工程中的未完依赖；报告可完成任务，但不能据此认证无条件证明。

## 2. Lean 4 验收

- 没有题面：选「形式化 → 征集 Lean 题面」，给出预期类型、关键定义与边界。此阶段允许显式标注题面占位，不接受证明结题。
- 已有题面：填包含同一 40 位 Git 提交号的 `.lean` 永久链接、声明全名（多项用分号分隔）、精确工具链和 mathlib 提交号（未使用填 `none`）。冻结导入、定义和依赖清单。题面、证明提交和复验环境分别记录。
- 独立复核人在隔离的干净环境检查项目构建脚本，按 `lean-toolchain`、`lake-manifest.json` 及锁定版本构建，不更新依赖。记录执行命令、输出和提交号，例如 `lake build` 后用 `lake env lean Check.lean` 运行导入目标模块的检查文件，逐一执行 `#check 声明全名`、`#print axioms 声明全名`。
- 对照原文与冻结的声明、定义、导入，不能靠同名、增加假设或弱化目标过关。工具链兼容时使用 [Lean Comparator](https://github.com/leanprover/comparator) 辅助比对。检查目标的传递依赖；拒绝 `sorry`、`admit`、`sorryAx`、未批准公理或绕过内核。默认仅允许经复核的 `propext`、`Classical.choice`、`Quot.sound`。仅通过编译或打印类型不够。
- 复核人在 Issue 留下版本、日志、对照结果和结论。本站不自动执行上传的代码。方法、失败路线和部分引理都可作为 Session，但不能冒充整题证明。

## 3. 发布与修订

在任务大厅点「发布问题」→ 预览 → 在 GitHub 发布，保留生成的 MA-1 JSON。维护者核对以上内容后添加 `atlas-approved`，用单一 `mp:100` 等标签确定积分。MP 不兑换现金，认领不计分。实质修改前撤下审核标签，记录日期和修订理由；改变命题的修改另开版本并互链。勘误请在原 Issue 或仓库 Issue 中附任务编号及依据。

## English · MA-1

For new tasks, provide enough information for an independent researcher or agent to reproduce the work. Indexing, claiming, completing an audit and verifying a proof are distinct events.

1. **Check for duplicates** by problem number, author, declaration, assumptions and conclusion. Attach new methods and failed attempts as sessions. Link a narrower subproblem to its parent and state the remaining gap.
2. **Credit the source.** Distinguish the proposer, subsequent authors and formalizers. Include an HTTPS link with a problem number or section. Mark original questions explicitly; a pseudonym is acceptable and a source URL is optional. Attribution does not imply submission, endorsement or sponsorship. Share only authorized, sanitized public material.
3. **State the target.** Define objects, quantifiers in order, hypotheses, edge cases, conclusion and required deliverables. Date the literature check, cite known results and flag disputed claims. Distinguish preprints, refereed work and formalizations. A placeholder is not evidence that a problem is mathematically open.
4. **Choose acceptance criteria.** Peer review needs explicit criteria and cannot confer Lean verification.

| Type | Required evidence |
| --- | --- |
| open | Proof or checked counterexample to the original claim. A failed search is insufficient. |
| gap | Cite the baseline and prove a strict improvement with its range. |
| formalize | First a compilable statement and correspondence to the source if missing; otherwise a proof of the known result. |
| check | Independently reproduce a pinned proof; report build logs, statement comparison and axioms. Record failures too. |
| audit | Trace incomplete dependencies, assumptions, reproduction steps and impact. The report is the deliverable. |

For example, M034 requires all positive dimensions and group counts, including coincident points. A single dimension is partial progress. Completing M046 means tracing gaps in FLT, not certifying the full proof.

**Lean 4.** Without a statement choose formalization → statement wanted. Explicit placeholders are allowed only for drafting. Otherwise give a permanent .lean URL containing the same 40-character commit in its path, qualified declarations separated by semicolons, exact Lean version and mathlib commit or `none`. Freeze definitions, imports and dependencies. Record both the reference and solution commits.

An independent reviewer inspects build scripts and uses a clean isolated checkout with the pinned toolchain and manifest. Record commands and logs, e.g. `lake build`, then `lake env lean Check.lean` importing the target module and running `#check` and `#print axioms` on each target. Compare definitions, imports and statements with the frozen target and original text; use Lean Comparator where supported. Reject weakened statements, added hypotheses, kernel bypasses, placeholders and unapproved transitive axioms. Default reviewed allowlist: `propext`, `Classical.choice`, `Quot.sound`. A build alone is insufficient. Report findings on the issue. This site does not execute submissions.

**Publish and revise.** Select Post task → Preview → Open GitHub. Keep the generated MA-1 JSON intact. Maintainers review and apply `atlas-approved` and one optional MP label such as `mp:100`. MP has no monetary value. Claims earn no points. Remove approval before material edits, log the date and reason, and link new versions for changed statements. Report corrections via Issues with the task ID and evidence.
