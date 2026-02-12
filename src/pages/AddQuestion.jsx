import { useState } from "react";
import { addQuestion } from "../services/api";

const AddQuestion = () => {
  const [form, setForm] = useState({
    question: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctAnswer: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const saveQuestion = async () => {
    // 🔍 VERY IMPORTANT DEBUG LINE
    console.log("📤 Sending to backend:", form);

    try {
      const response = await addQuestion(form);

      // 🔍 LOG BACKEND RESPONSE
      console.log("✅ Backend response:", response.data);

      alert("✅ Question saved to DB!");

      setForm({
        question: "",
        optionA: "",
        optionB: "",
        optionC: "",
        optionD: "",
        correctAnswer: ""
      });
    } catch (err) {
      console.error("❌ Error from backend:", err);
      alert("❌ Error saving question");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Question</h2>

      <input
        name="question"
        placeholder="Question"
        value={form.question}
        onChange={handleChange}
      /><br /><br />

      <input
        name="optionA"
        placeholder="Option A"
        value={form.optionA}
        onChange={handleChange}
      /><br /><br />

      <input
        name="optionB"
        placeholder="Option B"
        value={form.optionB}
        onChange={handleChange}
      /><br /><br />

      <input
        name="optionC"
        placeholder="Option C"
        value={form.optionC}
        onChange={handleChange}
      /><br /><br />

      <input
        name="optionD"
        placeholder="Option D"
        value={form.optionD}
        onChange={handleChange}
      /><br /><br />

      <input
        name="correctAnswer"
        placeholder="Correct Answer"
        value={form.correctAnswer}
        onChange={handleChange}
      /><br /><br />

      <button onClick={saveQuestion}>Save Question</button>
    </div>
  );
};

export default AddQuestion;
