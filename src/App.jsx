import { NavLink, Outlet, useLoaderData } from 'react-router-dom'
import sections from './data/reactSections.json'
import { getFirstPath } from './loaders'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">React раздел</p>
          <h1>Маршрутизация и статьи</h1>
        </div>

        <nav className="switchers" aria-label="Разделы React">
          {sections.map((section) => (
            <NavLink
              className="switcher"
              key={section.id}
              to={`/react/${section.id}/${section.topics[0].id}`}
            >
              {section.title}
            </NavLink>
          ))}
        </nav>
      </header>

      <Outlet />
    </div>
  )
}

export function ArticlePage() {
  const { section, topic } = useLoaderData()

  return (
    <main className="content-layout">
      <aside className="sidebar" aria-label={`Темы раздела ${section.title}`}>
        <p className="sidebar-title">{section.title}</p>
        <nav className="article-list">
          {section.topics.map((item) => (
            <NavLink
              className="article-link"
              key={item.id}
              to={`/react/${section.id}/${item.id}`}
            >
              <span>{item.title}</span>
              <small>{item.readTime}</small>
            </NavLink>
          ))}
        </nav>
      </aside>

      <article className="article">
        <p className="section-label">{section.title}</p>
        <h2>{topic.title}</h2>
        <p className="lead">{topic.summary}</p>

        {topic.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </article>
    </main>
  )
}

export function NotFound() {
  return (
    <main className="not-found">
      <h2>Страница не найдена</h2>
      <NavLink className="home-link" to={getFirstPath()}>
        Вернуться к разделу React
      </NavLink>
    </main>
  )
}

export default App
