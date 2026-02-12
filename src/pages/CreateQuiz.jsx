// CreateQuiz.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Plus,
  Trash2,
  Copy,
  Check,
  ArrowLeft,
  Clock,
  HelpCircle
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { useCustomQuiz } from '../context/CustomQuizContext';

function CreateQuiz() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { createQuiz } = useCustomQuiz();

  // -------------------- STATE --------------------
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState(10);

  const [questions, setQuestions] = useState([
    {
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0
    }
  ]);

  const [generatedCode, setGeneratedCode] = useState(null);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState({});

  const durationOptions = [5, 10, 15, 20, 30, 45, 60];

  // -------------------- QUESTION HANDLERS --------------------
  function addQuestion() {
    setQuestions([
      ...questions,
      { question: '', options: ['', '', '', ''], correctAnswer: 0 }
    ]);
  }

  function removeQuestion(index) {
    if (questions.length === 1) return;
    setQuestions(questions.filter((_, i) => i !== index));
  }

  function updateQuestion(index, field, value) {
    const updated = [...questions];
    updated[index][field] = value;
    setQuestions(updated);
  }

  function updateOption(qIndex, oIndex, value) {
    const updated = [...questions];
    updated[qIndex].options[oIndex] = value;
    setQuestions(updated);
  }

  // -------------------- VALIDATION --------------------
  function validateForm() {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Quiz title is required';
    }

    questions.forEach((q, qi) => {
      if (!q.question.trim()) {
        newErrors[`question_${qi}`] = 'Question is required';
      }
      q.options.forEach((opt, oi) => {
        if (!opt.trim()) {
          newErrors[`option_${qi}_${oi}`] = 'Option is required';
        }
      });
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // -------------------- SUBMIT (DB SAVE) --------------------
  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      // 🔥 SAVE EACH QUESTION TO DB
      for (let i = 0; i < questions.length; i++) {
        const q = questions[i];

        const payload = {
          question: q.question.trim(),
          optionA: q.options[0].trim(),
          optionB: q.options[1].trim(),
          optionC: q.options[2].trim(),
          optionD: q.options[3].trim(),
          correctAnswer: q.options[q.correctAnswer].trim()
        };

        await axios.post(
          'http://localhost:8080/api/add',
          payload
        );
      }

      // ✅ AFTER DB SAVE → GENERATE QUIZ CODE
      const formattedQuestions = questions.map((q, index) => ({
        id: index + 1,
        question: q.question.trim(),
        options: q.options.map(o => o.trim()),
        correctAnswer: q.correctAnswer
      }));

      const code = createQuiz(
        {
          title: title.trim(),
          description: description.trim(),
          duration,
          questions: formattedQuestions
        },
        user?.id || null,
        user?.name || null
      );

      setGeneratedCode(code);

    } catch (err) {
      console.error(err);
      alert('Failed to save quiz. Please try again.');
    }
  }

  // -------------------- UTILS --------------------
  function copyCode() {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function resetForm() {
    setGeneratedCode(null);
    setTitle('');
    setDescription('');
    setDuration(10);
    setQuestions([{ question: '', options: ['', '', '', ''], correctAnswer: 0 }]);
  }

  // -------------------- SUCCESS SCREEN --------------------
  if (generatedCode) {
    return (
      <div className="min-h-screen pt-20 px-4">
        <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow text-center">
          <Check className="mx-auto text-green-500 w-12 h-12 mb-4" />
          <h1 className="text-2xl font-bold mb-2">Quiz Created!</h1>

          <p className="mb-4">Your Quiz Code</p>

          <div className="flex justify-center items-center gap-3 mb-6">
            <span className="text-3xl font-mono font-bold">{generatedCode}</span>
            <button onClick={copyCode}>
              {copied ? <Check /> : <Copy />}
            </button>
          </div>

          <div className="flex gap-3 justify-center">
            <button className="btn btn-outline" onClick={() => navigate('/join-quiz')}>
              Join Quiz
            </button>
            <button className="btn btn-primary" onClick={resetForm}>
              Create Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  // -------------------- FORM --------------------
  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="max-w-3xl mx-auto">
        <button onClick={() => navigate(-1)} className="mb-4 flex items-center gap-2 text-3xl font-bold text-white">
          <ArrowLeft size={16} /> Back
        </button>

        <h1 className="text-3xl font-bold mb-6 text-3xl font-bold text-white">Create Custom Quiz</h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* QUIZ DETAILS */}
          <div className="bg-white p-6 rounded-xl shadow ">
            <label className="block mb-2">Quiz Title *</label>
            <input
              className="input w-full"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
            {errors.title && <p className="text-red-500">{errors.title}</p>}

            <label className="block mt-4 mb-2">Description</label>
            <textarea
              className="input w-full"
              value={description}
              onChange={e => setDescription(e.target.value)}
            />

            <label className="block mt-4 mb-2 flex items-center gap-1">
              <Clock size={16} /> Duration
            </label>
            <select
              className="input"
              value={duration}
              onChange={e => setDuration(Number(e.target.value))}
            >
              {durationOptions.map(d => (
                <option key={d} value={d}>{d} minutes</option>
              ))}
            </select>
          </div>

          {/* QUESTIONS */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold flex items-center gap-2 text-3xl font-bold text-white">
                <HelpCircle size={18} /> Questions
              </h2>
              <button type="button" onClick={addQuestion} className="btn btn-outline text-3xl font-bold text-white">
                <Plus size={16} /> Add Question
              </button>
            </div>

            {questions.map((q, qi) => (
              <div key={qi} className="bg-white p-6 rounded-xl shadow">
                <div className="flex justify-between mb-3">
                  <strong>Question {qi + 1}</strong>
                  {questions.length > 1 && (
                    <button type="button" onClick={() => removeQuestion(qi)}>
                      <Trash2 className="text-red-500" />
                    </button>
                  )}
                </div>

                <input
                  className="input w-full mb-3"
                  placeholder="Enter question"
                  value={q.question}
                  onChange={e => updateQuestion(qi, 'question', e.target.value)}
                />

                <div className="grid grid-cols-2 gap-3">
                  {q.options.map((opt, oi) => (
                    <div key={oi} className="relative">
                      <input
                        className="input w-full pr-10"
                        placeholder={`Option ${oi + 1}`}
                        value={opt}
                        onChange={e => updateOption(qi, oi, e.target.value)}
                      />
                      <button
                        type="button"
                        className={`absolute right-2 top-1/2 -translate-y-1/2 ${
                          q.correctAnswer === oi ? 'text-green-500' : 'text-gray-400'
                        }`}
                        onClick={() => updateQuestion(qi, 'correctAnswer', oi)}
                      >
                        <Check />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* SUBMIT */}
          <div className="flex justify-end gap-3 text-3xl font-bold text-white">
            <button type="button" onClick={() => navigate(-1)} className="btn btn-outline">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Create Quiz
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default CreateQuiz;
