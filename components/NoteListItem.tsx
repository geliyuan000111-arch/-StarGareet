import React from 'react';
import { Note } from '../types';

interface NoteListItemProps {
  note: Note;
  isHighlighted?: boolean;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onUpdateRemark: (id: string, remark: string) => void;
  onAnchor?: () => void;
}

export const NoteListItem: React.FC<NoteListItemProps> = ({ 
  note, 
  isHighlighted,
  onDelete, 
  onToggleComplete,
  onUpdateRemark,
  onAnchor
}) => {
  const dateStr = new Date(note.timestamp).toLocaleDateString('zh-CN', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  const handleRemarkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateRemark(note.id, e.target.value);
  };

  const isBond = note.category === '羁绊';

  return (
    <div 
      id={`note-${note.id}`}
      className={`group flex flex-col p-4 bg-white border rounded-xl transition-all duration-500 
        ${note.isCompleted ? 'bg-gray-50 border-gray-100 opacity-60' : 'border-gray-100 hover:shadow-md'}
        ${isHighlighted ? 'ring-4 ring-yellow-400/50 scale-[1.02] shadow-xl bg-yellow-50 z-10' : ''}
        ${isBond ? 'border-pink-50 hover:border-pink-200' : ''}
      `}
    >
      <div className="flex items-start gap-3">
        {!isBond ? (
          <button 
            onClick={() => onToggleComplete(note.id)}
            className={`mt-1 flex-shrink-0 w-5 h-5 rounded border flex items-center justify-center transition-colors
              ${note.isCompleted ? 'bg-indigo-500 border-indigo-500 text-white' : 'border-gray-300 bg-white hover:border-indigo-400'}
            `}
          >
            {note.isCompleted && <i className="fas fa-check text-[10px]"></i>}
          </button>
        ) : (
          <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-pink-100 flex items-center justify-center text-pink-500">
             <i className="fas fa-heart text-[10px]"></i>
          </div>
        )}

        <div className="flex-1 min-w-0">
          <p className={`text-gray-700 text-sm md:text-base leading-relaxed break-words whitespace-pre-wrap 
            ${note.isCompleted ? 'line-through decoration-gray-400 text-gray-400' : ''}`}>
            {note.content}
          </p>

          {/* 链接解析状态或预览 */}
          {!isBond && note.isParsing ? (
            <div className="mt-3 block bg-slate-50 border border-dashed border-slate-200 rounded-lg p-3 animate-pulse">
              <div className="flex items-center gap-2 mb-2">
                <i className="fas fa-spinner fa-spin text-indigo-400 text-[10px]"></i>
                <span className="text-[10px] font-bold text-gray-400 uppercase">正在尝试解析网页内容...</span>
              </div>
              <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-slate-200 rounded w-1/2"></div>
            </div>
          ) : note.linkMetadata ? (
            <a 
              href={note.linkMetadata.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-3 block bg-slate-50 border border-slate-100 rounded-lg p-3 hover:bg-slate-100 transition-colors group/link"
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <i className="fas fa-link text-indigo-400 text-[10px]"></i>
                  <span className="text-[10px] font-bold text-gray-400 uppercase truncate">
                    {note.linkMetadata.siteName || "网页预览"}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-gray-800 line-clamp-1 group-hover/link:text-indigo-600 transition-colors">
                  {note.linkMetadata.title}
                </h4>
                <p className="text-xs text-gray-500 line-clamp-2 leading-snug">
                  {note.linkMetadata.description}
                </p>
              </div>
            </a>
          ) : null}
          
          <div className="mt-3">
            <div className="flex items-center gap-2 mb-1">
               <i className={`fas fa-info-circle text-[10px] ${note.remark ? 'text-indigo-400' : 'text-gray-300'}`}></i>
               <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">备注</span>
            </div>
            <input 
              type="text"
              value={note.remark || ''}
              onChange={handleRemarkChange}
              placeholder="添加补充备注..."
              className="w-full text-xs p-2 bg-slate-50/50 border border-transparent hover:border-gray-200 focus:border-indigo-200 focus:bg-white rounded transition-all focus:outline-none text-gray-600 italic"
            />
          </div>

          <div className="mt-3 flex items-center justify-between">
            <span className="text-[10px] text-gray-400 font-medium tracking-wide uppercase">
              {dateStr}
            </span>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
              {onAnchor && (
                <button 
                  onClick={onAnchor}
                  className="text-gray-300 hover:text-indigo-500 p-1"
                  title="回到原对话位置"
                >
                  <i className="fas fa-anchor text-xs"></i>
                </button>
              )}
              <button 
                onClick={() => onDelete(note.id)}
                className="text-gray-300 hover:text-red-500 p-1"
                title="删除"
              >
                <i className="fas fa-trash-alt text-xs"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};