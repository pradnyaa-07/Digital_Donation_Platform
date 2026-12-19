export default function SiteFooter() {
  return (
    <footer className="homura-footer">
      <div className="homura-footer-inner">
        <div>
          <p className="homura-footer-brand">Digital Donation Platform</p>
          <small>In-kind giving for children in care homes. College project — frontend demo.</small>
        </div>
        <small>© {new Date().getFullYear()} All rights reserved.</small>
      </div>
    </footer>
  )
}