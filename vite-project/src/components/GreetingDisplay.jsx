function GreetingDisplay({ greeting, fontSize }) {
  return (
    <h1 className="greeting" style={{ fontSize: `${fontSize}px` }}>
      {greeting}
    </h1>
  )
}

export default GreetingDisplay
