# StudyMate 学习系统（AGH 社区插件）

把 StudyMate 的学习技能包带进 AGH：十三个可读的技能（自学总控、课程设计、讲解、出题评估、
资料收集、采图、记录维护、答疑等），外加一份说明本包在 AGH 里运行边界的技能
（`agh-runtime-notes`）。

## 装好之后有什么

- `learning-system` —— 学习模式总控：开场、盘问、调度角色、维护学习工作区；
- `record-keeping` —— 学习记录与共享记忆的写入规范；
- `curriculum-designer` —— 课程大纲与实验课节点；
- `learning-coach` / `lesson-design` —— 讲解与课件写法；
- `layered-practice` / `practice-evaluator` —— 分层练习与出题、判分；
- `resource-scout` / `image-scout` —— 资料收集与配图采集；
- `learning-discovery` / `evidence-check` —— 方向探索与证据核对；
- `local-qa` —— 阅读端就地答疑；
- `agh-runtime-notes` —— **先读这条**：本包没有原生工具，学习数据按文件读写。

## 学习工作区

工作区是一堆 Markdown + YAML 文件，技能按「文件归属」读写它们：

```
<workspace>/.learning/MEMORY.yaml
<workspace>/.learning/subjects/<slug>/subject.yaml
<workspace>/.learning/subjects/<slug>/curriculum.yaml
<workspace>/.learning/subjects/<slug>/progress.yaml
<workspace>/.learning/subjects/<slug>/lessons/<NNNN>-<节点 id>.md
<workspace>/.learning/subjects/<slug>/lessons/<NNNN>-<节点 id>.quiz.json
<workspace>/.learning/subjects/<slug>/learning-records/*.md
```

工作区路径的取值顺序：环境变量 `STUDYMATE_WORKSPACE` → `LEARN_WORKSPACE` →
`$AGH_HOME/studymate-config.yaml` 里的 `workspace:`；都没有时问学生，不猜。

## 与来源包的差异

来源包是宿主插件：它带 `studymate_*` 原生工具、网页阅读端、`/api` 路由、预设作用域与后台
任务（导出、实验代跑）。这些依赖宿主进程自身的能力，社区插件表达不了，因此本包**只发布技能**，
不注册工具、不含界面。技能正文里点名工具的地方，由 `agh-runtime-notes` 给出「用文件工具做同一
件事」的对应做法；本包不谎称 AGH 里有这些工具或入口。

## 许可

MIT，见 `LICENSE`。
