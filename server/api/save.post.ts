import { writeFile } from 'fs/promises'
import { join } from 'path'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { content } = body
    
    if (!content || typeof content !== 'string') {
      throw createError({
        statusCode: 400,
        message: '内容不能为空'
      })
    }
    
    // 保存到 public/data 目录
    const filePath = join(process.cwd(), 'public', 'data', 'saved-text.txt')
    
    // 确保目录存在
    const { mkdir } = await import('fs/promises')
    const { dirname } = await import('path')
    await mkdir(dirname(filePath), { recursive: true })
    
    // 写入文件
    await writeFile(filePath, content, 'utf-8')
    
    return {
      success: true,
      message: '文件保存成功',
      timestamp: new Date().toISOString()
    }
  } catch (error) {
    console.error('保存文件错误:', error)
    throw createError({
      statusCode: 500,
      message: '保存文件失败: ' + (error as Error).message
    })
  }
})
