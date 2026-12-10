import Card from '@/components/ui/Card/Card'
import Tag, { TagList } from '@/components/ui/Tag/Tag'
import { useLanguage } from '@/i18n/useLanguage'

const DETAIL_BLOCKS = ['workflow', 'contributions', 'outcome']

const ProjectCard = ({ project }) => {
  const { t } = useLanguage()
  const copy = t(`projects.${project.key}`)
  const details = DETAIL_BLOCKS.filter((block) => copy[block])

  return (
    <Card as="article" className="project-card">
      <h5 className="project-card__title">{copy.title}</h5>
      <ul className="project-card__meta">
        {copy.period && <li><Tag>{copy.period}</Tag></li>}
        {project.teamSize && <li><Tag>{t('projects.team', { count: project.teamSize })}</Tag></li>}
      </ul>
      {copy.role && (
        <p className="project-card__role">
          <strong>{t('projects.labels.role')}:</strong> {copy.role}
        </p>
      )}
      <p className="project-card__summary">{copy.summary}</p>

      {details.length > 0 && (
        <details className="project-card__details">
          <summary>
            <span className="when-closed">{t('projects.labels.details')}</span>
            <span className="when-open">{t('projects.labels.hide')}</span>
          </summary>
          <dl>
            {details.map((block) => (
              <div key={block} className={`project-card__block project-card__block--${block}`}>
                <dt>{t(`projects.labels.${block}`)}</dt>
                <dd>
                  {Array.isArray(copy[block]) ? (
                    <ul>
                      {copy[block].map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  ) : copy[block]}
                </dd>
              </div>
            ))}
          </dl>
        </details>
      )}

      <div className="project-card__footer">
        <TagList items={project.technologies} />
      </div>
    </Card>
  )
}

export default ProjectCard
