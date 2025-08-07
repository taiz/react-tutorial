import React, { useState, useEffect } from 'react';

const getQuestionFromGPT = async (char) => {
  const response = await fetch('http://localhost:3001/api/generate-question', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ char }),
  });
  const data = await response.json();
  return data.question;
};

function App() {
  const [char, setChar] = useState('あ');
  const [question, setQuestion] = useState('');

  const generate = async () => {
    const hiraList = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん'.split('');
    const randomChar = hiraList[Math.floor(Math.random() * hiraList.length)];
    setChar(randomChar);
    const q = await getQuestionFromGPT(randomChar);
    setQuestion(q);
  };

  useEffect(() => {
    generate();
  }, []);

  return (
    <div>
      <h1 style={{ fontSize: '5rem' }}>{char}</h1>
      <p>{question}</p>
      <button onClick={generate}>次の疑問</button>
    </div>
  );
}
<<<<<<< Local Changes
const getQuestionFromGPT = async (char) => {
 const response = await fetch('http://localhost:3001/api/generate-question', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ char: 'あ' })
});
||||||| Old File
const getQuestionFromGPT = async (char) => {
 const response = await fetch('http://localhost:3001/api/generate-question', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ char: 'あ' })
});
=======

export default App;
>>>>>>> External Changes
