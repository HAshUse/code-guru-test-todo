function Greeting({ name }) {
  return (
    <div className="greeting-container">
      <p className="greeting-text">
        Hello, {name.trim() === '' ? 'Guest' : name}!
      </p>
    </div>
  )
}

export default Greeting
