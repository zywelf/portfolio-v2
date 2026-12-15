import type { Filter, Task } from './types'

export const SEED_TASKS: Task[] = [
  { id: 1, title: 'Send invoice to Marta', desc: 'March project, 12 hours', completed: false },
  { id: 2, title: 'Book dentist appointment', desc: '', completed: false },
  { id: 3, title: 'Review pull request #42', desc: 'Auth refactor', completed: true },
  { id: 4, title: 'Buy groceries', desc: 'Milk, eggs, bread, coffee', completed: false },
  { id: 5, title: 'Call the bank', desc: '', completed: true },
  { id: 6, title: 'Plan weekend trip', desc: 'Check train times', completed: false },
]

export const TUTORIAL_STEPS: { title: string; body: string }[] = [
  {
    title: 'Swipe right on a task to complete it',
    body: 'Drag any active task to the right. Swiping right again reopens it.',
  },
  {
    title: 'Swipe left to delete',
    body: 'Drag a task to the left. You can undo it right after.',
  },
  {
    title: 'Tap the bar below to add your own task',
    body: 'Give it a title and, if you like, a description.',
  },
]

export const HOW_IT_WORKS = [
  'Swipe right to complete or reopen a task.',
  'Swipe left to delete it. Tap Undo if you change your mind.',
  'Tap a task to see and edit its details.',
]

export const FILTER_LABELS: Record<Filter, string> = {
  all: 'All',
  active: 'Active',
  completed: 'Completed',
}
