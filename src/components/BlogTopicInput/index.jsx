import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { PenTool } from "@/components/icons";
import { Loader2Icon } from "lucide-react";

const BlogTopicInput = ({ inputValue, handleCreateBlog, loading }) => {
  const [input, setInput] = useState(inputValue);

  useEffect(() => {
    setInput(inputValue);
  }, [inputValue]);

  return (
    <section className="card p-4 rounded-md border bg-card">
      <h3 className="text-lg font-semibold mb-2">Chủ đề Blog</h3>
      <div className="flex gap-3 items-center">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          // enter key
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleCreateBlog(input);
            }
          }}
          aria-label="Chủ đề blog"
          placeholder="Nhập chủ đề blog của bạn (ví dụ: Lợi ích của thiền định)"
          className="flex-1 border rounded px-3 py-2 placeholder:text-muted-foreground"
        />
        {loading ? (
          <Button size="sm" disabled>
            <Loader2Icon className="animate-spin" />
            Tạo Nội Dung
          </Button>
        ) : (
          <Button
            onClick={() => handleCreateBlog(input)}
            type="submit"
            className="h-full"
            aria-label="Tạo Nội Dung"
          >
            Tạo Nội Dung
          </Button>
        )}
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        AI sẽ tạo ra nội dung blog dựa trên chủ đề bạn nhập
      </p>
    </section>
  );
};

export default BlogTopicInput;
