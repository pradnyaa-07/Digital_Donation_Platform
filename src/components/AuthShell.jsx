import TopNavbar from './TopNavbar'

/** Login / register pages — same top navbar as the rest of the app. */
export default function AuthShell({ children }) {
  return (
    <div className="app-shell">
      <TopNavbar />
      {children}
    </div>
  )
}