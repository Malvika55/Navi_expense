import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowDownLeft,
  ArrowUpRight,
  MoreHorizontal,
  Edit2,
  Trash2,
} from 'lucide-react';
import { Transaction } from '../../types';
import { formatINR, formatTime12h, getInitials } from '../../lib/formatters';
import { CategoryIcon } from '../common/CategoryIcon';
import { useExpenses } from '../../context/ExpenseContext';

interface TransactionItemProps {
  transaction: Transaction;
  onClick: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({
  transaction,
  onClick,
  onEdit,
  onDelete,
}) => {
  const { categories } = useExpenses();
  const [actionsOpen, setActionsOpen] = useState(false);

  const isIncome = transaction.type === 'income';
  const category = categories.find((c) => c.id === transaction.category_id);

  // Avatar background based on type or category
  const avatarBg = isIncome
    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
    : 'bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-400';

  return (
    <div className="border-b border-gray-100/70 dark:border-white/5 last:border-b-0">
      <div className="flex items-center p-3.5 sm:p-4 hover:bg-gray-50/80 dark:hover:bg-white/[0.03] transition-colors">
        <button
          type="button"
          onClick={onClick}
          className="group flex flex-1 min-w-0 items-center justify-between text-left cursor-pointer"
        >
          {/* Left side: Avatar & info */}
          <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
            <div className="relative shrink-0">
              <div
                className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center font-bold text-sm sm:text-base transition-transform group-hover:scale-105 ${avatarBg}`}
              >
                {category?.icon ? (
                  <CategoryIcon iconName={category.icon} size={20} />
                ) : (
                  <span>{getInitials(transaction.title)}</span>
                )}
              </div>

              {/* Type Mini Badge at corner */}
              <div
                className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-white ring-2 ring-white dark:ring-[#1a1825] ${
                  isIncome ? 'bg-navi-green' : 'bg-brand-600'
                }`}
              >
                {isIncome ? <ArrowDownLeft size={10} /> : <ArrowUpRight size={10} />}
              </div>
            </div>

            <div className="min-w-0">
              <h4 className="text-sm sm:text-[15px] font-bold text-gray-900 dark:text-white truncate group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                {transaction.title}
              </h4>

              <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                <span>{formatTime12h(transaction.time)}</span>
                <span>•</span>
                <span className="truncate max-w-[120px] sm:max-w-[180px]">
                  {transaction.category_name || category?.name || 'General'}
                </span>
                <span className="hidden xs:inline">•</span>
                <span className="hidden xs:inline text-[11px] font-medium px-1.5 py-0.2 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                  {transaction.payment_method}
                </span>
              </div>
            </div>
          </div>

          {/* Right side: Amount & Status */}
          <div className="flex flex-col items-end shrink-0 pl-3">
            <div
              className={`text-sm sm:text-base font-extrabold tracking-tight ${
                isIncome
                  ? 'text-navi-green dark:text-emerald-400'
                  : 'text-gray-900 dark:text-white'
              }`}
            >
              {isIncome ? `+ ${formatINR(transaction.amount)}` : `- ${formatINR(transaction.amount)}`}
            </div>

            <div className="flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 mt-0.5">
              <CheckCircle2 size={12} className="text-emerald-500" />
              <span className="hidden xs:inline">Successful</span>
            </div>
          </div>
        </button>

        {onEdit && onDelete && (
          <button
            type="button"
            onClick={() => setActionsOpen((open) => !open)}
            aria-label={`More actions for ${transaction.title}`}
            aria-expanded={actionsOpen}
            title="Transaction actions"
            className="p-2 ml-1 rounded-xl text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors shrink-0"
          >
            <MoreHorizontal size={19} />
          </button>
        )}
      </div>

      {actionsOpen && onEdit && onDelete && (
        <div className="flex justify-end gap-2 px-3.5 sm:px-4 pb-3">
          <button
            type="button"
            onClick={() => {
              setActionsOpen(false);
              onEdit();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-700 dark:text-gray-200 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 transition-colors"
          >
            <Edit2 size={13} />
            Edit
          </button>
          <button
            type="button"
            onClick={() => {
              setActionsOpen(false);
              onDelete();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-950/70 transition-colors"
          >
            <Trash2 size={13} />
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

