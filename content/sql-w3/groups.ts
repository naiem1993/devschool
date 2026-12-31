import type { SqlGroupDef } from './types'

export const SQL_GROUPS: SqlGroupDef[] = [
  {
    key: 'sql-basics',
    titleBn: 'SQL ফান্ডামেন্টালস',
    titleEn: 'SQL Fundamentals',
    sortOrder: 1,
  },
  {
    key: 'sql-joins',
    titleBn: 'জয়েন ও অ্যাগ্রিগেশন',
    titleEn: 'Joins & Aggregation',
    sortOrder: 2,
  },
  {
    key: 'sql-postgres',
    titleBn: 'স্কিমা ডিজাইন ও PostgreSQL',
    titleEn: 'Schema Design & PostgreSQL',
    sortOrder: 3,
  },
  {
    key: 'sql-real-world',
    titleBn: 'ট্রানজ্যাকশন, সিকিউরিটি ও প্রজেক্ট',
    titleEn: 'Transactions, Security & Project',
    sortOrder: 4,
  },
]
