import React, { useState } from 'react';

const Vocabulary = () => {
  const [words, setWords] = useState([
    { id: 1, kazakh: "сәлем", russian: "привет", english: "hello" },
    { id: 2, kazakh: "рахмет", russian: "спасибо", english: "thank you" },
    // Қосымша сөздер
  ]);

  const [newWord, setNewWord] = useState({ kazakh: '', russian: '', english: '' });

  const handleAddWord = () => {
    if (newWord.kazakh && newWord.russian) {
      setWords([...words, { ...newWord, id: words.length + 1 }]);
      setNewWord({ kazakh: '', russian: '', english: '' });
    }
  };

  return (
    <div className="vocabulary-page">
      <h1>Жаңа сөздер</h1>
      
      <div className="add-word-form">
        <input
          type="text"
          placeholder="Қазақша"
          value={newWord.kazakh}
          onChange={(e) => setNewWord({...newWord, kazakh: e.target.value})}
        />
        <input
          type="text"
          placeholder="Орысша"
          value={newWord.russian}
          onChange={(e) => setNewWord({...newWord, russian: e.target.value})}
        />
        <input
          type="text"
          placeholder="Ағылшынша"
          value={newWord.english}
          onChange={(e) => setNewWord({...newWord, english: e.target.value})}
        />
        <button onClick={handleAddWord}>Қосу</button>
      </div>

      <div className="words-list">
        {words.map(word => (
          <div key={word.id} className="word-card">
            <h3>{word.kazakh}</h3>
            <p>{word.russian}</p>
            <p>{word.english}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Vocabulary;