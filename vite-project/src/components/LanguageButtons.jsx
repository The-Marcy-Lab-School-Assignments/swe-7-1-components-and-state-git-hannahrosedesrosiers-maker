function LanguageButtons({ languages, language, selectLanguage }) {
  return (
    <section>
      <div className="button-row">
        {languages.map((currentLanguage) => (
          <button
            className={currentLanguage === language ? 'active' : ''}
            key={currentLanguage}
            onClick={() => selectLanguage(currentLanguage)}
          >
            {currentLanguage}
          </button>
        ))}
      </div>
    </section>
  )
}

export default LanguageButtons
