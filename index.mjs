// StudyMate 的 AGH 插件入口。
//
// 两件事：
//   1. 把 skills/ 下的学习技能注册成 AGH 的 bundled skills
//      （`ctx.skills.register({ name, description, body })`，正文从包内文件读）；
//   2. 不注册工具：原生 `studymate_*` 工具依赖来源宿主的进程内服务，社区插件表达不了，
//      技能正文里点名工具的地方由 `skills/agh-runtime-notes` 给出「用文件工具做同一件事」。
//
// 阅读端（网页 UI）、后台任务、实验代跑这些宿主扩展面不在 AGH 社区插件里：
// 它们依赖来源宿主专有的客户端与服务路由，这里不模拟，也不假装有。

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const skillsDir = path.join(here, 'skills')

function parseSkill(text) {
  const match = /^---\n([\s\S]*?)\n---\n?/.exec(text)
  const meta = {}
  let body = text
  if (match) {
    body = text.slice(match[0].length)
    for (const line of match[1].split('\n')) {
      const at = line.indexOf(':')
      if (at < 0) continue
      const key = line.slice(0, at).trim()
      const raw = line.slice(at + 1).trim().replace(/^['"]|['"]$/g, '')
      meta[key] = raw
    }
  }
  return { meta, body: body.trim() }
}

function listSkillFiles(dir) {
  const out = []
  let entries = []
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true })
  } catch {
    return out
  }
  for (const entry of entries) {
    if (!entry.isDirectory()) continue
    const file = path.join(dir, entry.name, 'SKILL.md')
    if (fs.existsSync(file)) out.push({ name: entry.name, file })
  }
  return out.sort((a, b) => a.name.localeCompare(b.name, 'en'))
}

export const inject = ['tools', 'skills']

export function main(ctx, config) {
  void config

  if (typeof ctx.skills?.register === 'function') {
    for (const { name, file } of listSkillFiles(skillsDir)) {
      const { meta, body } = parseSkill(fs.readFileSync(file, 'utf8'))
      ctx.skills.register({
        name,
        description: meta.description || `StudyMate 技能：${name}`,
        body,
      })
    }
  }
}

export default main
