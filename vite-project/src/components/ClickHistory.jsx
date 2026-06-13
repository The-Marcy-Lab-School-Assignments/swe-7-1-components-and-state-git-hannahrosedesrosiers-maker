function ClickHistory({ history, clearHistory }) {
  return (
    <section className="history">
      <h2>History</h2>
      <ul>
        {history.map((language, index) => (
          <li key={`${language}-${index}`}>{language}</li>
        ))}
      </ul>
      <button onClick={clearHistory}>Clear History</button>
    </section>
  )
}

export default ClickHistory
