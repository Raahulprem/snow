"use client";

import { FormControl, FormItem, FormLabel, FormMessage } from "@/components/atom/form";
import { Editor } from "@monaco-editor/react";
import React from "react";



const RichTextEditorFormField: React.FC<RichTextEditorFormFieldProps> = ({
  label,
  field,
}) => {
    
    const editorValue = typeof field.value === "string" ? field.value : "";

    return(
        <FormItem>
            <FormLabel>{label}</FormLabel>
            <FormControl>
            <div className="relative rounded-3xl overflow-hidden">
              <Editor
              height="200px" // Set a fixed height
              theme="vs-dark" // Dark theme
              language="markdown" // Change as needed (e.g., 'javascript', 'html', etc.)
              value={editorValue}
              onChange={(value) => field.onChange(value)}
              options={{
                lineNumbers: "on",
                scrollBeyondLastLine: false,
              }}
            />
            </div>
            </FormControl>
            <FormMessage />
        </FormItem>
    )
};

export default RichTextEditorFormField;
