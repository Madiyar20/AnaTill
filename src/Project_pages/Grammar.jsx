import React from 'react';
import './Appx.css';

function Grammar() {
  const grammarTopics = [
    {
      id: 1,
      title: "Жіктеу септіктері",
      description: "Қазақ тілінде 7 жіктеу септігі бар...",
      level: "Бастауыш"
    },
    {
      id: 2,
      title: "Етістік шақтары",
      description: "Қазақ тілінде етістіктің өткен, осы және келер шақтары бар...",
      level: "Орта"
    }
  ];

  return (
    <div className="grammar">
      <h2>Грамматика</h2>
      
      <div className="topics">
        {grammarTopics.map(topic => (
          <div key={topic.id} className="topic-card">
            <h3>{topic.title}</h3>
            <p className="level">{topic.level}</p>
            <p>{topic.description}</p>
            <button>Толығырақ</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Grammar;