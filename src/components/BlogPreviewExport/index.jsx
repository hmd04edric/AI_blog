import React from "react";
import { Button } from "@/components/ui/button";
import { CopyIcon, DownloadIcon } from "@/components/icons";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const BlogPreviewExport = ({ contentBlog }) => {
  return (
    <section className="card mt-6 p-4 rounded-md border bg-card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold">Xem trước & Xuất</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" type="button">
            <CopyIcon className="w-4 h-4" /> Sao chép
          </Button>
          <Button size="sm" type="button">
            <DownloadIcon className="w-4 h-4" /> Tải xuống
          </Button>
        </div>
      </div>

      <div className="min-h-[160px] border-t rounded p-4 text-sm text-muted-foreground blog_content">
        {contentBlog ? (
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {contentBlog}
          </ReactMarkdown>
        ) : (
          <p className="text-center">Chưa có nội dung blog</p>
        )}
      </div>
    </section>
  );
};

export default BlogPreviewExport;
