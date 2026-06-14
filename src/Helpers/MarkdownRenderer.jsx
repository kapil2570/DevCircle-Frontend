import React from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const MarkdownRenderer = ({markdownContent}) => {
  return (
    <div className='markdown-container'>
        <Markdown remarkPlugins={[remarkGfm]}>
            {markdownContent}
        </Markdown>
    </div>
  )
}

export default MarkdownRenderer