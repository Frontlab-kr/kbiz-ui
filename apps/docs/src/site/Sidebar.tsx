import { NavLink } from 'react-router';
import { docs, groups } from '../content/registry';

export function Sidebar({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  return (
    <nav id="kb-sidebar" className={`sidebar${open ? ' is-open' : ''}`} aria-label="문서 목차">
      {groups.map((group) => (
        <div key={group} className="sidebar-group">
          <h2 className="sidebar-heading">{group}</h2>
          <ul>
            {docs
              .filter((d) => d.group === group)
              .map((d) => (
                <li key={d.slug}>
                  <NavLink to={`/docs/${d.slug}`} onClick={onNavigate} className={d.status === 'planned' ? 'is-planned' : undefined}>
                    <span>{d.title}</span>
                    {d.status === 'planned' && <span className="badge">예정</span>}
                  </NavLink>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
