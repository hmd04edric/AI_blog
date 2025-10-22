import React, { useState } from "react";
import BlogTopicInput from "../../components/BlogTopicInput";
import BlogPreviewExport from "../../components/BlogPreviewExport";
import { GoogleGenerativeAI } from "@google/generative-ai";
import toast from "react-hot-toast";

const Editor = () => {
  const [inputValue, setInputValue] = useState("");
  const [contentBlog, setContentBlog] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreateBlog = async (input) => {
    setLoading(true);
    const prompt = `Tạo một bài blog về chủ đề: ${input}`;
    const genAI = new GoogleGenerativeAI(import.meta.env.VITE_API_GEMINI);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const result = await model.generateContent(prompt);
    const dataBlog = result.response.text();
    setLoading(false);
    setContentBlog(dataBlog);
    toast.success("Tạo nội dung blog thành công");
  };

  return (
    <div className="min-h-screen">
      <main className=" mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">Blog Editor</h2>

        <BlogTopicInput
          inputValue={inputValue}
          handleCreateBlog={handleCreateBlog}
          loading={loading}
        />

        <BlogPreviewExport contentBlog={contentBlog} />
      </main>
    </div>
  );
};

export default Editor;
