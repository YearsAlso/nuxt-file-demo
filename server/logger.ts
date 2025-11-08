import pino from 'pino'
import type { DestinationStream } from 'pino'
import { join } from 'path'
import { existsSync, mkdirSync } from 'fs'

// 使用 rotating-file-stream 进行按日期和大小轮转
// 需要安装 rotating-file-stream: npm install rotating-file-stream --save
const logsDir = join(process.cwd(), 'logs')
if (!existsSync(logsDir)) {
  mkdirSync(logsDir, { recursive: true })
}

// 按日期命名文件：app-YYYY-MM-DD.log
// 当文件超过 maxSize 时会轮转
import * as rfs from 'rotating-file-stream'
type RfsSize = `${number}B` | `${number}K` | `${number}M` | `${number}G`

const maxSize = (process.env.LOG_MAX_SIZE as RfsSize | undefined) ?? ('10M' as RfsSize) // 支持类似 '10M'

const generator = (time: Date | number | null) => {
  const d = time ? (typeof time === 'number' ? new Date(time) : time) : new Date()
  const date = d.toISOString().slice(0, 10)
  return `app-${date}.log`
}

const fileStream = rfs.createStream(generator, {
  size: maxSize,
  interval: '1d',
  path: logsDir,
  compress: 'gzip'
})

// 组合 stdout 与文件流
const streams = [
  { stream: process.stdout },
  { stream: fileStream }
]
// pino.multistream 在运行时可用，使用 unknown 来避免 any 类型
const multistream = ((pino as unknown) as { multistream: (...args: unknown[]) => DestinationStream }).multistream

const logger = pino(
  {
    level: process.env.LOG_LEVEL || 'info',
    base: { pid: process.pid }
  },
  multistream(streams)
)

export default logger
