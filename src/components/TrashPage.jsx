import { useState } from 'react'
import { MEDIA_TYPE_LABELS, MEDIA_TYPE_ICONS } from '../utils/storage'
import './TrashPage.css'

function formatDate(timestamp) {
  const date = new Date(timestamp)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export default function TrashPage({ fragments, onBack, onRestore, onDelete, onFragmentClick }) {
  const [confirmingId, setConfirmingId] = useState(null)

  const sortedFragments = [...fragments].sort((a, b) => (b.trashedAt || 0) - (a.trashedAt || 0))

  const handleRestore = (fragmentId) => {
    onRestore(fragmentId)
  }

  const handleDelete = (fragmentId) => {
    onDelete(fragmentId)
    setConfirmingId(null)
  }

  const handleConfirmDelete = (fragmentId) => {
    setConfirmingId(fragmentId)
  }

  const cancelDelete = () => {
    setConfirmingId(null)
  }

  return (
    <div className="trash-page">
      <header className="trash-header">
        <button className="back-btn" onClick={onBack}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M15 19l-7-7 7-7" />
          </svg>
          <span>返回</span>
        </button>
        <div className="trash-title">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 6h18" />
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
          </svg>
          <h1>回收站</h1>
        </div>
        <div className="trash-count">
          {fragments.length} 个碎片
        </div>
      </header>

      <main className="trash-main">
        {sortedFragments.length === 0 ? (
          <div className="empty-trash">
            <svg className="empty-icon" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M3 6h18" />
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
            </svg>
            <p className="empty-title">回收站是空的</p>
            <p className="empty-desc">已删除的碎片会出现在这里，可以恢复或彻底删除</p>
            <button className="btn btn-primary" onClick={onBack}>
              返回主墙
            </button>
          </div>
        ) : (
          <div className="trash-list">
            {sortedFragments.map((fragment) => (
              <div key={fragment.id} className="trash-item">
                <button 
                  className="trash-item-content"
                  onClick={() => onFragmentClick(fragment)}
                >
                  <div className="trash-item-icon">
                    {MEDIA_TYPE_ICONS[fragment.type]}
                  </div>
                  <div className="trash-item-info">
                    <h3 className="trash-item-title">{fragment.title}</h3>
                    <div className="trash-item-meta">
                      <span className="trash-item-type">
                        {MEDIA_TYPE_LABELS[fragment.type]}
                      </span>
                      <span className="trash-item-date">
                        {formatDate(fragment.trashedAt)}
                      </span>
                    </div>
                  </div>
                </button>
                
                <div className="trash-item-actions">
                  <button 
                    className="action-btn action-restore"
                    onClick={() => handleRestore(fragment.id)}
                    title="恢复"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M3 12s5-7 10-7 10 7 10 7-5 7-10 7-10-7-10-7z" />
                      <path d="M12 22V12" />
                    </svg>
                    <span>恢复</span>
                  </button>
                  {confirmingId === fragment.id ? (
                    <div className="confirm-actions">
                      <button className="action-btn action-cancel" onClick={cancelDelete}>
                        取消
                      </button>
                      <button 
                        className="action-btn action-delete"
                        onClick={() => handleDelete(fragment.id)}
                      >
                        确认删除
                      </button>
                    </div>
                  ) : (
                    <button 
                      className="action-btn action-delete"
                      onClick={() => handleConfirmDelete(fragment.id)}
                      title="彻底删除"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M3 6h18" />
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                      </svg>
                      <span>删除</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}