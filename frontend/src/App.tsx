import { useEffect, useState } from 'react'
import './App.css'
import { createUrl, getLinks } from './service/useShortener'

interface ShortLink {
  id: string
  url: string
  codigo: string
  visitas: number
  createdAt: string
}

function App() {
  const [originalUrl, setOriginalUrl] = useState('')
  const [shortUrl, setShortUrl] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const [links, setLinks] = useState<ShortLink[]>([])

  const handleGetLinks = async () => {
    try {
      const response = await getLinks()
      setLinks(response)
    } catch (err: any) {
      console.error('Erro ao carregar links:', err)
      setError('Erro ao carregar links')
    }
  }

  useEffect(() => {
    handleGetLinks()
  }, [])

  const handleCreateShortUrl = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')
    setShortUrl('')

    try {
      const response = await createUrl(originalUrl)
      setShortUrl(response.url)
      setOriginalUrl('')

      // Recarrega a lista de links após criar um novo
      await handleGetLinks()
    } catch (err: any) {
      console.error('Erro ao criar URL:', err)
      setError(err.response?.data?.error || 'Erro ao criar URL encurtada')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCopyUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url)
    } catch (err) {
      console.error('Erro ao copiar URL:', err)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }

  const totalLinks = links.length
  const totalClicks = links.reduce((sum, link) => sum + link.visitas, 0)
  const averageClicks = totalLinks > 0 ? Math.round(totalClicks / totalLinks) : 0

  return (
    <div className="app-container">
      <header className="header">
        <h1>URL Shortener</h1>
        <p>Transforme seus links longos em URLs curtas e rastreáveis</p>
      </header>

      <div className="main-content">
        <div className="card url-shortener">
          <h2 className="card-title">
            <span className="icon">🔗</span>
            Encurtar URL
          </h2>

          <form onSubmit={handleCreateShortUrl}>
            <div className="form-group">
              <label htmlFor="original-url" className="form-label">
                URL Original
              </label>
              <input
                id="original-url"
                type="url"
                className="form-input"
                placeholder="https://exemplo.com/sua-url-muito-longa"
                value={originalUrl}
                onChange={(e) => setOriginalUrl(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span>⏳</span>
                  Encurtando...
                </>
              ) : (
                <>
                  <span>✨</span>
                  Encurtar URL
                </>
              )}
            </button>
          </form>

          {error && (
            <div className="success-message" style={{ background: 'rgba(245, 87, 108, 0.1)', borderColor: 'rgba(245, 87, 108, 0.3)' }}>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                ❌ {error}
              </p>
            </div>
          )}

          {shortUrl && (
            <div className="success-message">
              <p style={{ fontSize: '0.875rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                ✅ URL encurtada com sucesso!
              </p>
              <div className="short-url-display">
                <input
                  type="text"
                  className="short-url"
                  value={shortUrl}
                  readOnly
                />
                <button
                  className="btn-copy"
                  onClick={() => handleCopyUrl(shortUrl)}
                >
                  📋 Copiar
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="card-title">
            <span className="icon">📊</span>
            Seus Links
          </h2>

          <div className="links-list">
            {links.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">🔍</div>
                <p>Nenhum link encurtado ainda</p>
                <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
                  Crie seu primeiro link usando o formulário ao lado
                </p>
              </div>
            ) : (
              links.map((link) => (
                <div key={link.id} className="link-item">
                  <div className="link-header">
                    <div className="link-urls">
                      <p className="original-url" title={link.url}>
                        🌐 {link.url}
                      </p>
                      <a
                        href={`http://localhost:3000/url/${link.codigo}`}
                        className="short-url-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        ⚡ localhost:3000/url/{link.codigo}
                        <span style={{ fontSize: '0.75rem' }}>↗</span>
                      </a>
                    </div>
                    <div className="link-stats">
                      👁️ {link.visitas} {link.visitas === 1 ? 'clique' : 'cliques'}
                    </div>
                  </div>

                  <div className="link-meta">
                    <span className="meta-item">
                      📅 {formatDate(link.createdAt)}
                    </span>
                    <span className="meta-item">
                      🔑 {link.codigo}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{totalLinks}</div>
            <div className="stat-label">Total de Links</div>
          </div>

          <div className="stat-card">
            <div className="stat-value">{totalClicks}</div>
            <div className="stat-label">Total de Cliques</div>
          </div>

          <div className="stat-card">
            <div className="stat-value">{averageClicks}</div>
            <div className="stat-label">Média de Cliques</div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
