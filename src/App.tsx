import { Suspense } from 'react'
import { Link, Route, Routes } from 'react-router'
import UseDemo from './demos/01-use/UseDemo'
import './App.css'
import RegisterForm from './demos/02-actions-forms/ActionsFormsDemo'

function Home() {
  return (
    <section className="demo-page">
      <header className="demo-page__header">
        <h1>React 19 — demos</h1>
        <p>Elegí un tema para abrir su página.</p>
      </header>

      <ul className="demo-list">
        <li>
          <Link to="/01-use">
            <span className="demo-id">01</span>
            Hook use
          </Link>
        </li>
        <li>
          <Link to="/02-actions-forms">
            <span className="demo-id">02</span>
            Actions Forms
          </Link>
        </li>
      </ul>
    </section>
  )
}

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <Link className="app-brand" to="/">
          React 19 hooks
        </Link>
        <Link to="/01-use">01-use</Link>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/01-use"
            element={
              <Suspense fallback={<p>Cargando…</p>}>
                <UseDemo userId="1" />
              </Suspense>
            }
          />
          <Route
            path='/02-actions-forms'
            element={
              <Suspense>
                <RegisterForm />
              </Suspense>
            }
          />
        </Routes>
      </main>
    </div>
  )
}

export default App
