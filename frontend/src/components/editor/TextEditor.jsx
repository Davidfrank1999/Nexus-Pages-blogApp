"use client";

import { useState, useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import { Button } from "../ui/button";
import { useCallback } from "react";
import { EditorProvider, extensions, Separator, ToolbarDemo, ToolbarTipTap } from "./extensions";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";


export default function TextEditor({initialData, blogId}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [title, setTitle] = useState(initialData?.title || "");
  const [excerpt, setExcerpt] = useState(initialData?.excerpt || "");
  const [tags, setTags] = useState(initialData?.tags || []);

  const editor = useEditor({
    extensions: extensions,
    content: initialData?.content ? JSON.parse(initialData.content) : `<p>Start writing...</p>`,
    editorProps: {
      attributes: {
        class: "prose prose-slate focus:outline-none",
        spellcheck: "false",
      },
    },
  });
  

  useEffect(() => {
    if (!editor) return;

    const handleTransaction = ({ editor }) => {
      const { selection } = editor.state;
      const { $from } = selection;
      const textBefore = $from.parent.textBetween(0, $from.parentOffset, null, "\ufffc");

      if (textBefore.endsWith("/")) {
        setMenuOpen(true);
      } else {
        setMenuOpen(false);
      }
    };

    editor.on("transaction", handleTransaction);

    return () => editor.off("transaction", handleTransaction);
  }, [editor]);

  //Image @TODO: move this to a separate file, and make it disappear on click outside
  const addImage = useCallback(() => {
    const url = window.prompt('URL')

    if (url) {
      editor.chain().focus().setImage({ src: url }).run()
    }
  }, [editor])

  
  if (!editor) return null;

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex justify-center">
      <div className="w-full max-w-6xl bg-white rounded-xl shadow-md p-6">

        <div className="mb-8 space-y-6">
        {/* Excerpt */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Excerpt
          </label>
          <Input 
            placeholder="Write a short summary..." 
            value={excerpt} 
            onChange={e => setExcerpt(e.target.value)} 
            className="border-gray-300 focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tags
          </label>
          <Input
            placeholder="Add a tag and press Enter"
            onKeyDown={e => {
              if (e.key === "Enter") {
                const newTag = e.currentTarget.value.trim().toLowerCase();
                if (newTag && !tags.includes(newTag)) {
                  setTags([...tags, newTag]);
                }
                e.currentTarget.value = "";
                e.preventDefault();
              }
            }}
            className="border-gray-300 focus:ring-2 focus:ring-indigo-500"
          />

          {/* Tag badges */}
          <div className="flex flex-wrap gap-2 mt-2">
            {tags.map((tag, index) => (
              <Badge 
                key={index} 
                variant="secondary" 
                className="cursor-pointer px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition"
                onClick={() => setTags(tags.filter((_, i) => i !== index))}
              >
                {tag} ✕
              </Badge>
            ))}
          </div>
        </div>

        {/* Blog Title */}
        <div className="pt-6 text-center">
          <input
            type="text"
            placeholder="Your Blog Title..."
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="
              w-full 
              bg-transparent 
              text-4xl font-bold text-center 
              border-none 
              shadow-none 
              focus:outline-none 
              focus:bg-gray-100 
              placeholder-gray-400
              rounded-2xl
            "
          />
        </div>


      </div>



        <EditorProvider editor={ editor }  blogId={blogId} title={title} setTitle={setTitle} excerpt={excerpt} setExcerpt={setExcerpt} tags={tags} setTags={setTags}>
          {/*  <ToolbarDemo editor={editor} /> */} {/* @TODO: this was replaced, remove after testing */}
          <ToolbarTipTap/>
        </EditorProvider>

        <div className="space-y-2">
          <EditorContent editor={editor} />
        </div>
        {/* @TODO: sort and move this / meunu else were */}
        {menuOpen && <div className="absolute bg-white shadow p-2 rounded">
          <Button onClick={addImage} variant="outline" size="sm">Add Image</Button>
        </div>}
      </div>

    </div>
  );
}
