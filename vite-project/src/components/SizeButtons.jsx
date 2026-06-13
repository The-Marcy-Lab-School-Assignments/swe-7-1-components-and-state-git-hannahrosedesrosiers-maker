function SizeButtons({ increaseFontSize, decreaseFontSize }) {
  return (
    <div className="button-row">
      <button onClick={decreaseFontSize}>A-</button>
      <button onClick={increaseFontSize}>A+</button>
    </div>
  )
}

export default SizeButtons
