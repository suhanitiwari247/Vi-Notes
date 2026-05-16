import { useState } from 'react'
import axios from 'axios'

function Editor() {
  const [text, setText] = useState('')
  const [score, setScore] = useState(null)

  const analyzeText = async () => {
    try {
      const response = await axios.post(
        'http://localhost:5000/api/report/analyze',
        {
          text,
        }
      )

      setScore(response.data.score)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div>
      <textarea
        className='form-control'
        rows='10'
        placeholder='Start typing here...'
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></textarea>

      <button
        className='btn btn-primary mt-3'
        onClick={analyzeText}
      >
        Analyze
      </button>

      {score && (
        <div className='alert alert-success mt-3'>
          Authenticity Score: {score}%
        </div>
      )}
    </div>
  )
}

export default Editor