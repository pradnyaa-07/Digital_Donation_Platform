import SiteFooter from './SiteFooter'
import TopNavbar from './TopNavbar'

export default function Layout({ children, title, marketing = false }) {
  return (
    <div className="app-shell">
      <TopNavbar />
      <main className={marketing ? 'main-content homura-main' : 'main-content'}>
        {title && <h1 className="page-title">{title}</h1>}
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}