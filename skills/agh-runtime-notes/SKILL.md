---
name: agh-runtime-notes
description: 本包在 AGH 里的运行边界：十二个学习技能可用，但没有原生 studymate_* 工具；学习数据一律按工作区文件读写，不假装调工具。
---

# 本包在 AGH 里的运行边界

这套技能来自 StudyMate 的宿主插件。宿主里的 `studymate_*` 原生工具、网页阅读端与后台任务
（导出、实验代跑）都依赖宿主进程自身的服务，AGH 社区插件表达不了，所以**本包只有技能**。

## 硬规则

1. **不要假装调用 `studymate_*` 工具**。正文里点名它们的地方，按「用文件工具做同一件事」执行：
   - `studymate_workspace_context` → 读 `<workspace>/.learning/MEMORY.yaml`（只要「我是谁」
     「教学偏好」「学习习惯」三节）、各科目 `subject.yaml` 与 `progress.yaml`；
   - `studymate_lesson_read` → 按节点 id 在 `<subject>/lessons/` 下找 `<NNNN>-<节点 id>.md`
     与同名 `.quiz.json`；
   - `studymate_validate_curriculum` → 按 `schemas` 与技能正文的字段要求逐项自查，把结论如实报出。
2. 工作区路径：插件配置里没有，就读环境变量 `STUDYMATE_WORKSPACE` 或
   `$AGH_HOME/studymate-config.yaml` 的 `workspace:`；都没有就直接问学生工作区在哪，别猜。
3. 校验结论是**事实**：逐条给文件、行号与「阻断/提示」，不给「大概没问题」。
4. 阅读端、题目交互界面、实验代跑在本包不存在：要学生作答就把题目写进文件并说明怎么交回，
   不要承诺「点一下就能跑」。
