import SectionTitle from '@/components/ui/SectionTitle/SectionTitle'
import { useLanguage } from '@/i18n/useLanguage'
import { clientProjectGroups } from '@/data/projects'
import Reveal, { RevealGroup, RevealItem } from '@/components/ui/Reveal/Reveal'
import FeaturedProject from './FeaturedProject'
import ProjectCard from './ProjectCard'
import './Projects.scss'

const Projects = () => {
  const { t } = useLanguage()

  return (
    <section id="projects" className="section section--alt projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionTitle id="projects-title" lead={t('projects.subtitle')}>{t('projects.title')}</SectionTitle>
        <FeaturedProject />
        <Reveal>
          <h3 className="projects__subheading">{t('projects.others')}</h3>
        </Reveal>
        {clientProjectGroups.map(({ key, projects }) => (
          <section key={key} className="projects__group" aria-labelledby={`projects-${key}`}>
            <h4 id={`projects-${key}`} className="projects__group-title">{t(`projects.groups.${key}`)}</h4>
            <RevealGroup as="ul" className="projects__grid">
              {projects.map((project) => (
                <RevealItem key={project.key}>
                  <ProjectCard project={project} />
                </RevealItem>
              ))}
            </RevealGroup>
          </section>
        ))}
      </div>
    </section>
  )
}

export default Projects
