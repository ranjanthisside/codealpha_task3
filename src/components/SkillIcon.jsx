import {
  FaJava,
  FaJs,
  FaNodeJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaAws,
} from 'react-icons/fa6';
import {
  SiC,
  SiSpringboot,
  SiApachekafka,
  SiExpress,
  SiMysql,
  SiMongodb,
} from 'react-icons/si';

const ICON_MAP = {
  java: FaJava,
  javascript: FaJs,
  c: SiC,
  nodejs: FaNodeJs,
  springboot: SiSpringboot,
  kafka: SiApachekafka,
  react: FaReact,
  express: SiExpress,
  git: FaGitAlt,
  github: FaGithub,
  aws: FaAws,
  mysql: SiMysql,
  mongodb: SiMongodb,
};

export function SkillIcon({ iconKey, className = 'w-6 h-6', style }) {
  const Icon = ICON_MAP[iconKey];
  if (!Icon) return null;
  return <Icon className={className} style={style} aria-hidden="true" />;
}
