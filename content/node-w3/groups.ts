import type { NodeGroupDef } from './types'

export const NODE_GROUPS: NodeGroupDef[] = [
  {
    key: 'node-basics',
    titleBn: 'Node.js ফান্ডামেন্টালস',
    titleEn: 'Node.js Fundamentals',
    sortOrder: 1,
  },
  {
    key: 'node-core',
    titleBn: 'কোর মডিউল ও HTTP',
    titleEn: 'Core Modules & HTTP',
    sortOrder: 2,
  },
  {
    key: 'node-express',
    titleBn: 'Express.js ও REST API',
    titleEn: 'Express.js & REST APIs',
    sortOrder: 3,
  },
  {
    key: 'node-production',
    titleBn: 'টেস্টিং, ডিপ্লয়মেন্ট ও প্রজেক্ট',
    titleEn: 'Testing, Deployment & Project',
    sortOrder: 4,
  },
]
