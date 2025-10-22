import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { PenTool, Sun } from "@/components/icons";
import { Link } from "react-router-dom";

const Header = () => {
  const [theme, setTheme] = useState(
    JSON.parse(localStorage.getItem("theme")) || "light"
  );

  const handleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", JSON.stringify(newTheme));
  };

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);
  return (
    <div className="py-4 px-6 flex items-center justify-between border-b bg-transparent">
      <div className="flex items-center gap-3">
        <PenTool className="h-6 w-6" style={{ color: "var(--foreground)" }} />
        <div className="text-xl font-semibold"><Link to="/">AI Blog Generator</Link></div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="link" size="sm" type="button">
          <Link to="/editor">Editor</Link>
        </Button>
        <Button variant="link" size="sm" type="button">
          <Link to="/history">History</Link>
        </Button>

        <Button
          onClick={() => {
            handleTheme();
          }}
          aria-label="Toggle theme"
          className="h-9 w-9 p-2 rounded-md flex items-center justify-center"
        >
          <Sun className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
};

export default Header;
