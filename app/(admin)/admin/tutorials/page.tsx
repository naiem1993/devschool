import AdminHeader from '@/components/admin/AdminHeader'
import DataCard, { EmptyRow, thClass, trClass, tdClass } from '@/components/admin/DataCard'
import DeleteButton from '@/components/admin/DeleteButton'
import SyncAllTutorialsButton from '@/components/admin/SyncAllTutorialsButton'
import SyncHtmlW3Button from '@/components/admin/SyncHtmlW3Button'
import SyncCssW3Button from '@/components/admin/SyncCssW3Button'
import SyncJsW3Button from '@/components/admin/SyncJsW3Button'
import SyncTsW3Button from '@/components/admin/SyncTsW3Button'
import SyncReactW3Button from '@/components/admin/SyncReactW3Button'
import SyncTailwindW3Button from '@/components/admin/SyncTailwindW3Button'
import SyncNodeW3Button from '@/components/admin/SyncNodeW3Button'
import SyncNextW3Button from '@/components/admin/SyncNextW3Button'
import SyncSqlW3Button from '@/components/admin/SyncSqlW3Button'
import SyncPythonW3Button from '@/components/admin/SyncPythonW3Button'
import SyncGitW3Button from '@/components/admin/SyncGitW3Button'
import SyncBootstrapW3Button from '@/components/admin/SyncBootstrapW3Button'
import SyncSassW3Button from '@/components/admin/SyncSassW3Button'
import { HTML_CHAPTERS } from '@/content/html-w3'
import { CSS_CHAPTERS } from '@/content/css-w3'
import { JS_CHAPTERS } from '@/content/js-w3'
import { TS_CHAPTERS } from '@/content/ts-w3'
import { REACT_CHAPTERS } from '@/content/react-w3'
import { TAILWIND_CHAPTERS } from '@/content/tailwind-w3'
import { NODE_CHAPTERS } from '@/content/node-w3'
import { NEXT_CHAPTERS } from '@/content/next-w3'
import { SQL_CHAPTERS } from '@/content/sql-w3'
import { PYTHON_CHAPTERS } from '@/content/python-w3'
import { GIT_CHAPTERS } from '@/content/git-w3'
import { BOOTSTRAP_CHAPTERS } from '@/content/bootstrap-w3'
import { SASS_CHAPTERS } from '@/content/sass-w3'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function TutorialsPage() {
  const items = await prisma.tutorial.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
    include: {
      _count: { select: { chapters: true, groups: true } },
    },
  })

  return (
    <div className='space-y-6'>
      <AdminHeader
        title='Tutorials'
        subtitle={`${items.length} records`}
        action={
          <div className='flex items-center gap-2 flex-wrap'>
            <SyncAllTutorialsButton />
            <SyncHtmlW3Button totalCount={HTML_CHAPTERS.length} />
            <SyncCssW3Button totalCount={CSS_CHAPTERS.length} />
            <SyncJsW3Button totalCount={JS_CHAPTERS.length} />
            <SyncTsW3Button totalCount={TS_CHAPTERS.length} />
            <SyncReactW3Button totalCount={REACT_CHAPTERS.length} />
            <SyncTailwindW3Button totalCount={TAILWIND_CHAPTERS.length} />
            <SyncNodeW3Button totalCount={NODE_CHAPTERS.length} />
            <SyncNextW3Button totalCount={NEXT_CHAPTERS.length} />
            <SyncSqlW3Button totalCount={SQL_CHAPTERS.length} />
            <SyncPythonW3Button totalCount={PYTHON_CHAPTERS.length} />
            <SyncGitW3Button totalCount={GIT_CHAPTERS.length} />
            <SyncBootstrapW3Button totalCount={BOOTSTRAP_CHAPTERS.length} />
            <SyncSassW3Button totalCount={SASS_CHAPTERS.length} />
            <Link href='/admin/tutorials/new' className='admin-btn'>+ New tutorial</Link>
          </div>
        }
      />

      <DataCard title='All tutorials' count={items.length}>
        <table className='w-full text-sm'>
          <thead className='border-b border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/30'>
            <tr>
              <th className={thClass}>Title</th>
              <th className={thClass}>Difficulty</th>
              <th className={thClass}>Chapters</th>
              <th className={thClass}>Groups</th>
              <th className={thClass}>Status</th>
              <th className={thClass + ' text-right'}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => {
              const chapterCount = it._count.chapters
              const groupCount = it._count.groups
              return (
                <tr key={it.id} className={trClass}>
                  <td className={tdClass + ' font-medium text-slate-900 dark:text-white'}>{it.titleBn}</td>
                  <td className={tdClass}>
                    <span className='inline-flex items-center rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300 capitalize'>
                      {it.difficulty}
                    </span>
                  </td>
                  <td className={tdClass}>
                    <Link
                      href={`/admin/tutorials/${it.id}/chapters`}
                      className={
                        'inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-md transition-colors ' +
                        (chapterCount > 0
                          ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-500/15'
                          : 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-500/15')
                      }
                      title='Manage chapters'
                    >
                      {chapterCount > 0 ? chapterCount : '0 (add)'}
                    </Link>
                  </td>
                  <td className={tdClass}>
                    <Link
                      href={`/admin/tutorials/${it.id}/chapters`}
                      className='text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors'
                      title='Manage groups'
                    >
                      {groupCount}
                    </Link>
                  </td>
                  <td className={tdClass}>
                    {it.isPublished ? (
                      <span className='inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400'>
                        <span className='w-1.5 h-1.5 rounded-full bg-emerald-500' />
                        Live
                      </span>
                    ) : (
                      <span className='inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-400'>
                        <span className='w-1.5 h-1.5 rounded-full bg-slate-400' />
                        Draft
                      </span>
                    )}
                  </td>
                  <td className={tdClass + ' text-right whitespace-nowrap'}>
                    <div className='flex items-center justify-end gap-1'>
                      <Link
                        href={`/admin/tutorials/${it.id}/chapters`}
                        className='inline-flex items-center text-xs font-medium px-2 py-1 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'
                      >
                        Chapters
                      </Link>
                      <Link
                        href={`/admin/tutorials/${it.id}/edit`}
                        className='inline-flex items-center text-xs font-medium px-2 py-1 rounded-md text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-colors'
                      >
                        Edit
                      </Link>
                      <DeleteButton endpoint={`/api/admin/tutorials/${it.id}`} />
                    </div>
                  </td>
                </tr>
              )
            })}
            {items.length === 0 && <EmptyRow colSpan={6} message='No tutorials yet. Create your first one.' />}
          </tbody>
        </table>
      </DataCard>
    </div>
  )
}
