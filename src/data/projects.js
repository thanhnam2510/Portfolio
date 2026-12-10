import teamflowLogo from '@/assets/images/teamflow/logo-mark.svg'
import shotHome from '@/assets/images/teamflow/home.jpg'
import shotKanban from '@/assets/images/teamflow/kanban.jpg'
import shotRoom from '@/assets/images/teamflow/room.jpg'
import shotRequests from '@/assets/images/teamflow/requests.jpg'
import shotAssets from '@/assets/images/teamflow/assets.jpg'
import shotPerf from '@/assets/images/teamflow/perf-manager.jpg'

/** Featured personal project. Copy lives in `projects.teamflow` in the locale files. */
export const teamflow = {
  logo: teamflowLogo,
  liveUrl: 'https://thanhnam2510.github.io/ProjectPersional_Landingpage/',
  demoSourceUrl: 'https://github.com/thanhnam2510/teamflow_demo',
  shots: [
    { key: 'home', src: shotHome },
    { key: 'kanban', src: shotKanban },
    { key: 'room', src: shotRoom },
    { key: 'requests', src: shotRequests },
    { key: 'assets', src: shotAssets },
    { key: 'perf', src: shotPerf },
  ],
  featureGroups: ['collaborate', 'work', 'people', 'operations'],
  stack: [
    'Angular 22', 'TypeScript', 'Signals', 'Angular Material 3',
    '.NET 10', 'ASP.NET Core', 'EF Core 9', 'MySQL',
    'SignalR', 'LiveKit', 'MailKit', 'Docker',
    'React', 'Vite', 'GitHub Actions',
  ],
}

/** Case studies grouped by employer. Translated copy lives in the project locales. */
export const clientProjectGroups = [
  {
    key: 'amaris',
    projects: [
      {
        key: 'digitalizationParameter',
        technologies: ['C#', 'ASP.NET Core', 'EF Core', 'Angular', 'SQL Server', 'PostgreSQL', 'Progress SQL', 'SignalR', 'WebSCADA', 'REST APIs', 'Swagger'],
      },
      {
        key: 'mfott',
        teamSize: 5,
        technologies: ['C#', '.NET 10', 'Angular 8', 'SQL Server', 'Stored Procedures', 'Microservices', 'DDD', 'RabbitMQ', 'REST APIs', 'Email'],
      },
      {
        key: 'mexApp',
        technologies: ['C#', 'ASP.NET Web Forms', 'SQL', 'Stored Procedures', 'Cpk'],
      },
    ],
  },
  {
    key: 'sevago',
    projects: [
      {
        key: 'congLuongCom',
        teamSize: 4,
        technologies: ['React', '.NET 9', 'Azure', 'MySQL', 'SQL Server', 'Elasticsearch', 'Redis', 'REST APIs', 'Postman'],
      },
    ],
  },
  {
    key: 'aegona',
    projects: [
      {
        key: 'pandaloyalty',
        teamSize: 5,
        technologies: ['Node.js', 'C# (.NET Core 3.1)', 'MySQL', 'Docker', 'Zalo API', 'KiotViet API', 'QR', 'MVC', 'Swagger'],
      },
      {
        key: 'plantManagement',
        teamSize: 5,
        technologies: ['C#', 'NestJS', 'Angular', 'Tailwind CSS', 'PostgreSQL', 'REST APIs', 'Zalo API', 'Postman'],
      },
      {
        key: 'saleMiniapp',
        teamSize: 4,
        technologies: ['React', 'JavaScript', 'Docker', 'REST APIs', 'Zalo API', 'VNPay', 'KiotViet', 'Grab', 'Postman'],
      },
    ],
  },
]
