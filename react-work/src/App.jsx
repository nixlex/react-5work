import { useState, useEffect } from 'react'
import './App.css'
import FactCard from './components/FactCard'

function App() {
  const [facts, setFacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchFacts()
  }, [])

  const fetchFacts = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch('https://catfact.ninja/facts?limit=20')
      
      if (!response.ok) {
        throw new Error('Не удалось загрузить данные')
      }
      
      const data = await response.json()
      setFacts(data.data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const loadMoreFacts = async () => {
    try {
      setLoading(true)
      const response = await fetch('https://catfact.ninja/facts?limit=10')
      
      if (!response.ok) {
        throw new Error('Не удалось загрузить данные')
      }
      
      const data = await response.json()
      setFacts(prevFacts => [...prevFacts, ...(data.data || [])])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }
  
  const filteredFacts = facts.filter(fact => {
    return fact.fact.toLowerCase().includes(searchTerm.toLowerCase())
  })

  return (
    <div className="app">
      <header className="header">
        <h1>Cat Facts API</h1>
      </header>

      <div className="controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Поиск по тексту факта..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {loading && facts.length === 0 && (
        <div className="loading">
          <p>Загрузка данных...</p>
        </div>
      )}

      {error && (
        <div className="error">
          <p>Ошибка: {error}</p>
          <button onClick={fetchFacts} className="retry-button">
            Попробовать снова
          </button>
        </div>
      )}

      {!loading && !error && facts.length > 0 && (
        <>
          <div className="results-info">
            <p>Найдено фактов: {filteredFacts.length}</p>
          </div>

          <div className="facts-list">
            {filteredFacts.length > 0 ? (
              filteredFacts.map((fact, index) => (
                <FactCard key={`${fact.fact}-${index}`} fact={fact.fact} />
              ))
            ) : (
              <div className="no-results">
                <p>Факты не найдены</p>
              </div>
            )}
          </div>

          {searchTerm === '' && (
            <div className="load-more">
              <button 
                onClick={loadMoreFacts} 
                className="load-more-button"
                disabled={loading}
              >
                {loading ? 'Загрузка...' : 'Показать ещё'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default App
