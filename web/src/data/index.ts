export const siteInfo = {
  name: 'LZ',
  title: '后端开发工程师',
  email: 'hello@example.com',
  phone: '131-0000-0000',
  wechat: 'LZ_Developer',
  github: 'github.com/lzhuang',
  location: '中国 · 北京',
  blog: 'juejin.cn/user/lzhuang',
  heroDesc:
    '专注于构建高性能、高可用的后端系统\n热爱技术，喜欢解决复杂问题',
  aboutShort:
    '我是一名后端开发工程师，拥有 5 年的开发经验，擅长 Java / Go 语言，熟悉分布式系统设计与开发。热衷于技术分享和开源贡献，目前在某互联网公司从事核心系统的设计与开发。',
  aboutLong:
    '我是一名热爱编程的后端开发工程师，喜欢研究技术难题，并持续输出优质的技术文章。\n\n我相信技术的核心不仅是写代码，更是解决问题的艺术。通过不断学习、研究技术本质，并保持开放的团队协作与沟通，业余时间我喜欢写技术文章、参与开源项目、跑步和旅行。',
}

export const navItems = [
  { label: '首页', path: '/' },
  { label: '关于我', path: '/about' },
  { label: '项目', path: '/projects' },
  { label: '博客', path: '/blog' },
  { label: '开源', path: '/opensource' },
  { label: '简历', path: '/resume' },
  { label: '联系我', path: '/contact' },
]

export const stats = [
  { value: '5+', label: '工作经验' },
  { value: '30+', label: '项目经验' },
  { value: '20+', label: '技术文章' },
  { value: '100+', label: '博客文章' },
]

export const techStack = [
  { name: 'Java', color: '#e76f00' },
  { name: 'Spring Boot', color: '#6db33f' },
  { name: 'MySQL', color: '#4479a1' },
  { name: 'Redis', color: '#dc382d' },
  { name: 'Docker', color: '#2496ed' },
  { name: 'Kubernetes', color: '#326ce5' },
  { name: 'Kafka', color: '#231f20' },
  { name: 'Go', color: '#00add8' },
  { name: 'Linux', color: '#fcc624' },
  { name: 'Nginx', color: '#009639' },
  { name: 'RocketMQ', color: '#d77310' },
  { name: 'Git', color: '#f05032' },
]

export const skills = {
  backend: [
    { name: 'Java', level: 90 },
    { name: 'Go', level: 80 },
    { name: 'Spring Boot', level: 85 },
    { name: 'Spring Cloud', level: 80 },
  ],
  middleware: [
    { name: 'MySQL', level: 85 },
    { name: 'Redis', level: 90 },
    { name: 'MongoDB', level: 70 },
    { name: 'Kafka', level: 75 },
  ],
  infra: [
    { name: 'Docker', level: 80 },
    { name: 'Kubernetes', level: 70 },
    { name: 'Linux', level: 85 },
    { name: 'Nginx', level: 80 },
  ],
  flat: [
    { name: 'Java', level: 90 },
    { name: 'Go', level: 75 },
    { name: 'Spring Boot', level: 85 },
    { name: 'Kubernetes', level: 70 },
    { name: 'MySQL', level: 80 },
    { name: 'Kafka', level: 75 },
    { name: 'Redis', level: 85 },
    { name: 'Nginx', level: 80 },
    { name: 'Docker', level: 80 },
    { name: '消息队列', level: 80 },
  ],
}

export const experiences = [
  {
    period: '2021.06 - 至今',
    company: '某某科技有限公司',
    role: '高级后端开发工程师',
    desc: '负责核心业务系统的设计与开发，带领团队完成多个重要项目，支撑日均千万级请求量。',
  },
  {
    period: '2019.03 - 2021.05',
    company: '某某互联网公司',
    role: '后端开发工程师',
    desc: '参与电商平台后端系统设计，负责订单、支付、库存等核心模块的设计与实现。',
  },
  {
    period: '2018.07 - 2019.02',
    company: '某某软件公司',
    role: '后端开发工程师',
    desc: '从事企业级应用开发，参与项目需求分析、系统设计和编码实现。',
  },
]

export const education = {
  period: '2014.09 - 2018.06',
  school: '某某大学',
  degree: '计算机科学与技术 · 本科',
  major: '主修课程：数据结构、操作系统、计算机网络、数据库系统等。',
}

export const philosophies = [
  {
    title: '代码质量',
    desc: '追求简洁、可读、可维护的代码',
    icon: 'code',
  },
  {
    title: '技术驱动',
    desc: '用技术解决实际问题，创造价值',
    icon: 'zap',
  },
  {
    title: '持续学习',
    desc: '保持好奇心，不断探索新技术',
    icon: 'book',
  },
]

export const hobbies = [
  { name: '阅读', icon: 'book-open' },
  { name: '跑步', icon: 'footprints' },
  { name: '旅行', icon: 'plane' },
  { name: '摄影', icon: 'camera' },
  { name: '音乐', icon: 'music' },
]

export const achievements = [
  { title: '开源贡献者', desc: '累计 PR 50+ Commits', icon: 'git-branch' },
  { title: '技术大拿', desc: '累计阅读 50w+', icon: 'trophy' },
  { title: '掘金 Lv5', desc: '优秀内容创作者', icon: 'award' },
  { title: '技术周刊', desc: 'LeanCode 周刊', icon: 'newspaper' },
]

export type Project = {
  id: string
  title: string
  desc: string
  tags: string[]
  category: 'all' | 'personal' | 'work' | 'opensource'
  stars?: number
  forks?: number
  github?: string
  demo?: string
  features?: string[]
  results?: { label: string; value: string }[]
  highlights?: string[]
}

export const projects: Project[] = [
  {
    id: 'distributed-permission',
    title: '分布式权限系统',
    desc: '基于 Spring Cloud + OAuth2 的分布式权限系统，支持单点登录、细粒度权限控制。',
    tags: ['Spring Cloud', 'OAuth2', 'Redis'],
    category: 'work',
    stars: 128,
    forks: 45,
  },
  {
    id: 'high-concurrency-seckill',
    title: '高并发秒杀系统',
    desc: '基于 Redis + RabbitMQ 的高并发秒杀系统，支持超卖控制、异步下单、限流等。',
    tags: ['Spring Boot', 'Redis', 'MQ'],
    category: 'personal',
    stars: 256,
    forks: 89,
    github: 'https://github.com/lzhuang/seckill',
    demo: '#',
    features: [
      'Redis 预减库存，防止超卖',
      'RabbitMQ 异步下单，削峰填谷',
      '分布式锁，防止重复下单',
      '订单最终一致性',
      '限流降级，保护系统稳定性',
    ],
    highlights: [
      'Redis Lua 原子操作，保证库存扣减原子性',
      '分布式锁 + 幂等令牌，保证订单幂等',
      '完整的限流熔断、降级机制设计',
      '分层架构，支持海量数据扩展',
    ],
    results: [
      { label: 'QPS', value: '10,000+' },
      { label: '并发用户', value: '100,000+' },
      { label: '系统可用性', value: '99.99%' },
      { label: '平均响应', value: '50ms' },
    ],
  },
  {
    id: 'data-viz-platform',
    title: '数据可视化平台',
    desc: '基于 Vue3 + Spring Boot 的数据可视化平台，支持多数据源接入、报表生成、在线展示。',
    tags: ['Vue3', 'Spring Boot', 'MySQL'],
    category: 'work',
    stars: 180,
    forks: 67,
  },
  {
    id: 'distributed-file',
    title: '分布式文件系统',
    desc: '基于 MinIO 的分布式文件存储服务。',
    tags: 'MinIO,Go,PostgreSQL'.split(','),
    category: 'personal',
    stars: 64,
    forks: 21,
  },
  {
    id: 'message-middleware',
    title: '消息中间件',
    desc: '轻量级消息中间件的设计与实现。',
    tags: ['Go', 'Kafka', 'Zookeeper'],
    category: 'opensource',
    stars: 76,
    forks: 25,
  },
  {
    id: 'smart-recommend',
    title: '智能推荐系统',
    desc: '基于用户行为的推荐系统。',
    tags: ['Python', 'Spark', 'Redis'],
    category: 'work',
    stars: 90,
    forks: 32,
  },
  {
    id: 'microservice-gateway',
    title: '微服务网关平台',
    desc: '基于 Spring Cloud Gateway 的微服务网关。',
    tags: ['Spring Boot', 'Cloud Alibaba'],
    category: 'work',
    stars: 110,
    forks: 32,
  },
  {
    id: 'order-center',
    title: '订单中心',
    desc: '支持分布式事务的订单中心系统。',
    tags: ['XXL-Job', 'MySQL', 'Redis'],
    category: 'work',
    stars: 76,
    forks: 25,
  },
]

export type BlogPost = {
  id: string
  title: string
  summary: string
  date: string
  views?: string
  tags?: string[]
  content: string
  toc?: { id: string; title: string; level: number }[]
}

export const blogPosts: BlogPost[] = [
  {
    id: 'redis-distributed-lock',
    title: '深入理解 Redis 分布式锁的实现原理',
    summary:
      '分析 Redis 分布式锁的实现原理，以及在高并发场景下的注意事项和优化方案。',
    date: '2024-01-15',
    views: '1.2k',
    tags: ['Redis', '分布式'],
    toc: [
      { id: 'why', title: '1. 为什么需要分布式锁', level: 1 },
      { id: 'redis-impl', title: '2. Redis 分布式锁的实现', level: 1 },
      { id: 'basic', title: '2.1 基本实现', level: 2 },
      { id: 'correct', title: '2.2 正确做法', level: 2 },
      { id: 'summary', title: '3. 总结', level: 1 },
    ],
    content: `
<h2 id="why">1. 为什么需要分布式锁</h2>
<p>在分布式系统中，多个进程/服务可能同时访问共享资源。为了保证数据的一致性和完整性，我们需要引入分布式锁机制，防止并发冲突导致的数据不一致。</p>
<p>常见的场景包括：库存扣减、订单创建、定时任务防重等。单机锁（如 synchronized、ReentrantLock）在多机部署时无法跨进程生效，因此需要分布式锁。</p>

<h2 id="redis-impl">2. Redis 分布式锁的实现</h2>
<h3 id="basic">2.1 基本实现</h3>
<p>使用 SETNX 命令可以实现简单的互斥：</p>
<pre><code>SET lock_key unique_value NX EX 30</code></pre>
<p>NX 表示仅在 key 不存在时设置，EX 表示过期时间（秒）。value 使用唯一标识，便于安全释放锁。</p>

<h3 id="correct">2.2 正确做法</h3>
<p>释放锁时必须使用 Lua 脚本保证原子性：</p>
<pre><code>if redis.call("get", KEYS[1]) == ARGV[1] then
  return redis.call("del", KEYS[1])
else
  return 0
end</code></pre>
<p>这样可以避免误删其他客户端持有的锁。生产环境中还可以考虑 Redlock、可重入、看门狗续期等方案。</p>

<h2 id="summary">3. 总结</h2>
<p>Redis 分布式锁实现简单、性能好，但需要注意过期时间、时钟漂移、主从切换等问题。在对一致性要求极高的场景下，可考虑基于 ZooKeeper / etcd 的方案。</p>
`,
  },
  {
    id: 'high-concurrency-system',
    title: '高并发系统设计：从理论到实践',
    summary: '结合实际项目经验，分享高并发系统的设计思路和关键技术点。',
    date: '2024-01-10',
    views: '980',
    tags: ['高并发', '架构'],
    content: `
<h2>概述</h2>
<p>高并发系统设计是后端工程师的核心能力之一。本文从缓存、异步、限流、分库分表等维度，结合真实项目经验进行拆解。</p>
<h2>缓存策略</h2>
<p>合理使用多级缓存（本地缓存 + Redis），注意缓存穿透、击穿、雪崩的防护。</p>
<h2>异步削峰</h2>
<p>通过消息队列将同步请求转为异步处理，平滑流量峰值，提升系统吞吐。</p>
`,
  },
  {
    id: 'spring-boot-perf',
    title: 'Spring Boot 性能优化最佳实践',
    summary: '包括 Spring Boot 应用性能优化的常用方法和工具，提升系统性能。',
    date: '2023-12-28',
    views: '1.5k',
    tags: ['Spring Boot', '性能'],
    content: `
<h2>JVM 调优</h2>
<p>合理设置堆内存、GC 策略，使用 JFR、Arthas 等工具进行性能分析。</p>
<h2>数据库优化</h2>
<p>索引设计、慢 SQL 治理、连接池参数调优是常见瓶颈点。</p>
`,
  },
  {
    id: 'k8s-deploy',
    title: 'Kubernetes 部署实战指南',
    summary: '从零开始搭建 Kubernetes 集群，并部署微服务应用。',
    date: '2023-12-20',
    views: '860',
    tags: ['K8s', 'DevOps'],
    content: `
<h2>集群搭建</h2>
<p>介绍 kubeadm 快速搭建、网络插件选择、存储类配置等基础工作。</p>
`,
  },
  {
    id: 'mysql-index',
    title: 'MySQL 索引优化深度解析',
    summary: '深入理解 MySQL 索引原理，分享索引优化的最佳实践。',
    date: '2023-12-15',
    views: '2.1k',
    tags: ['MySQL', '数据库'],
    content: `
<h2>B+ 树结构</h2>
<p>InnoDB 使用 B+ 树组织索引，理解叶子节点与非叶子节点有助于写出高效查询。</p>
`,
  },
  {
    id: 'distributed-tx',
    title: '分布式事务的那些坑与应对',
    summary: '探讨分布式系统中事务一致性，以及常见解决方案的优缺点。',
    date: '2023-12-10',
    views: '1.1k',
    tags: ['分布式', '事务'],
    content: `
<h2>常见方案</h2>
<p>2PC、TCC、Saga、本地消息表、最大努力通知等方案各有适用场景。</p>
`,
  },
]

export type OpenSourceRepo = {
  id: string
  name: string
  desc: string
  stars: number
  forks: number
  language?: string
}

export const openSourceRepos: OpenSourceRepo[] = [
  {
    id: 'my-spring-boot-starter',
    name: 'my-spring-boot-starter',
    desc: '自定义 Spring Boot Starter 集合',
    stars: 128,
    forks: 45,
    language: 'Java',
  },
  {
    id: 'distributed-id-generator',
    name: 'distributed-id-generator',
    desc: '分布式 ID 生成器',
    stars: 256,
    forks: 89,
    language: 'Java',
  },
  {
    id: 'microservice-demo',
    name: 'microservice-demo',
    desc: '微服务学习示例项目',
    stars: 180,
    forks: 67,
    language: 'Java',
  },
  {
    id: 'light-mq',
    name: 'light-mq',
    desc: '轻量级消息中间件',
    stars: 156,
    forks: 57,
    language: 'Go',
  },
  {
    id: 'excel-export',
    name: 'excel-export',
    desc: 'Excel 导出工具',
    stars: 88,
    forks: 32,
    language: 'Java',
  },
  {
    id: 'jwt-tool',
    name: 'jwt-tool',
    desc: 'JWT 工具库',
    stars: 112,
    forks: 38,
    language: 'Java',
  },
  {
    id: 'sharding-jdbc-demo',
    name: 'sharding-jdbc-demo',
    desc: 'Sharding-JDBC 分库分表实践',
    stars: 72,
    forks: 30,
    language: 'Java',
  },
  {
    id: 'redis-utils',
    name: 'redis-utils',
    desc: 'Redis 工具库',
    stars: 64,
    forks: 21,
    language: 'Java',
  },
]

export const resumeSkillGroups = [
  {
    label: '后端开发',
    items: ['Java', 'Go', 'Spring Boot', 'Spring Cloud'],
  },
  {
    label: '数据与中间件',
    items: ['MySQL', 'Redis', 'Kafka'],
  },
  {
    label: '工程与基础设施',
    items: ['Docker', 'Kubernetes', 'Linux', 'Nginx', 'Git'],
  },
]
