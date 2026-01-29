import {
  SiPython,
  SiDocker,
  SiGit,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiPostgresql,
  SiMongodb,
  SiLinux,
  SiGithub,
  SiGitlab,
  SiFigma,
  SiVisualstudiocode,
  SiPostman,
  SiJenkins,
  SiKubernetes,
  SiAmazon,
  SiGooglecloud,
  SiMicrosoftazure,
  SiOpenai,
  SiGitea,
  SiEsri,
  SiJupyter,
  SiMicrosoftoffice,
  SiGoogledocs,
  SiTrello,
  SiJira,
  SiAmazonec2,
  SiAmazons3,
  SiAmazonrds,
  SiAmazondynamodb,
  SiAmazoniam,
  SiAwslambda,
  SiAmazonapigateway,
  SiSonarqube,
  SiNextdotjs,
  SiFastapi,
  SiFastify,
  SiOpenjdk,
  SiExpress,
  SiGithubactions,
} from 'react-icons/si'
import { FaFlask, FaCheckCircle, FaBook, FaNetworkWired, FaMap, FaCloud, FaRobot, FaBug, FaCode, FaUsers, FaComments, FaBrain, FaSyncAlt, FaClock, FaGlobe, FaShieldAlt } from 'react-icons/fa'
import { VscCode } from 'react-icons/vsc'
import type { IconType } from 'react-icons'

export const toolsIconMap: Record<string, IconType> = {
  // Languages
  'Python': SiPython,
  'Java': SiOpenjdk,
  'JavaScript': SiJavascript,
  'TypeScript': SiTypescript,

  // Frontend
  'React': SiReact,
  'React.js': SiReact,
  'Next.js': SiNextdotjs,

  // Backend
  'Node.js': SiNodedotjs,
  'FastAPI': SiFastapi,
  'Node.js (Fastify)': SiFastify,
  'Express': SiExpress,

  // AI & ML
  'BERT & CNN': FaBrain,
  'Sentence Transformers & FAISS': FaRobot,

  // Databases
  'PostgreSQL': SiPostgresql,
  'MongoDB': SiMongodb,

  // DevOps & CI/CD
  'Docker': SiDocker,
  'Git': SiGit,
  'GitHub': SiGithub,
  'GitLab': SiGitlab,
  'Jenkins': SiJenkins,
  'Kubernetes': SiKubernetes,
  'Minikube': SiKubernetes,
  'GitHub Actions': SiGithubactions,
  'CI/CD': SiJenkins,
  'CI/CD pipelines': SiJenkins,

  // Cloud - AWS Services
  'AWS': SiAmazon,
  'EC2': SiAmazonec2,
  'Amazon EC2': SiAmazonec2,
  'S3': SiAmazons3,
  'Amazon S3': SiAmazons3,
  'RDS': SiAmazonrds,
  'Amazon RDS': SiAmazonrds,
  'VPC': FaCloud,
  'Amazon VPC': FaCloud,
  'Lambda': SiAwslambda,
  'DynamoDB': SiAmazondynamodb,
  'API Gateway': SiAmazonapigateway,
  'IAM': SiAmazoniam,
  'AWS IAM': SiAmazoniam,
  'Security Groups': FaShieldAlt,
  'AWS Elastic Beanstalk': SiAmazon,
  'Google Cloud': SiGooglecloud,
  'Azure': SiMicrosoftazure,

  // Tools
  'VS Code': SiVisualstudiocode,
  'Cursor': VscCode,
  'Anti Gravity': FaRobot,
  'Figma': SiFigma,
  'Postman': SiPostman,
  'Linux': SiLinux,
  'Networking': FaNetworkWired,
  'ArcGIS': SiEsri,
  'Base map': FaMap,

  // Reverse Engineering
  'Sonarqube': SiSonarqube,
  'Ghidra': FaBug,
  'Understand': FaCode,

  // Project Management
  'Trello': SiTrello,
  'Jira': SiJira,

  // AI & ML
  'LLMs': SiOpenai,
  'ChatGPT': SiOpenai,
  'RAG': FaBook,

  // Testing & QA
  'Testing': FaCheckCircle,
  'QA': FaCheckCircle,
  'Test': FaFlask,

  // Productivity & Notebooks
  'Jupyter Notebooks': SiJupyter,
  'Microsoft Office Suite': SiMicrosoftoffice,
  'Google Workspace': SiGoogledocs,

  // Soft Skills
  'Leadership and team management': FaUsers,
  'Communication and presentation': FaComments,
  'Critical thinking and problem-solving': FaBrain,
  'Adaptability and cultural sensitivity': FaGlobe,
  'Adaptability': FaSyncAlt,
  'Time management and organization': FaClock,
}

// Get icon for a tool, return default if not found
export const getToolIcon = (toolName: string): IconType => {
  return toolsIconMap[toolName] || SiPython
}
