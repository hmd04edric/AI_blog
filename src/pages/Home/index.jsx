import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className=" mt-10 flex flex-col items-center  min-h-screen px-6 text-center ">
      <h1 className="text-3xl md:text-4xl font-bold mb-4">AI Blog Generator</h1>
      <p className="text-gray-600 max-w-2xl">
        Transform your ideas into compelling blog posts with AI assistance. <br />
        Generate outlines, write content, and export beautiful articles.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 max-w-4xl">
        <div className="rounded-2xl border p-6 shadow-sm hover:shadow-md transition">
          <h3 className="font-semibold text-lg mb-2">AI-Powered</h3>
          <p className="text-gray-600 text-sm">
            Generate blog outlines and content suggestions using advanced AI
          </p>
        </div>

        <div className="rounded-2xl border p-6 shadow-sm hover:shadow-md transition">
          <h3 className="font-semibold text-lg mb-2">Rich Editor</h3>
          <p className="text-gray-600 text-sm">
            Full-featured text editor with formatting tools and live preview
          </p>
        </div>

        <div className="rounded-2xl border p-6 shadow-sm hover:shadow-md transition">
          <h3 className="font-semibold text-lg mb-2">Export Ready</h3>
          <p className="text-gray-600 text-sm">
            Export your finished articles in multiple formats
          </p>
        </div>
      </div>

      <div className="mt-10">
        <Button className="px-6 py-2 text-base font-medium">
            <Link to="/editor">Start Writing</Link>
        </Button>
      </div>
    </div>
  );
};

export default Home;
