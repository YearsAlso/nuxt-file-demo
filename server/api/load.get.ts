import { readFile } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'

export default defineEventHandler(async (event) => {
  try {
    const filePath = join(process.cwd(), 'public', 'data', 'saved-text.txt')
    
    // 检查文件是否存在
    if (!existsSync(filePath)) {
      return {
        content: '',
        message: '暂无保存的内容'
      }
    }
    
    // 读取文件
    const content = await readFile(filePath, 'utf-8')
    
    return {
      content,
      success: true
    }
  } catch (error) {
    console.error('读取文件错误:', error)
    throw createError({
      statusCode: 500,
      message: '读取文件失败: ' + (error as Error).message
    })
  }
})
