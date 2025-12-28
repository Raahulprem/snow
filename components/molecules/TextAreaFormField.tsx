"use client";
import {
    FormControl,
    FormDescription,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/atom/form";
import React from "react";


const TextAreaFormField: React.FC<TextAreaFormFieldProps> = ({
  label,
  description,
  placeholder,
  field,
}) => (
  <FormItem className="pt-3">
    <FormLabel>{label}</FormLabel>
    <FormControl>
      <textarea
        placeholder={placeholder}
        className="resize-none w-full border rounded-md p-2" 
        rows={3} // Default number of rows
        {...field}
      />
    </FormControl>
    {description && <FormDescription>{description}</FormDescription>}
    <FormMessage />
  </FormItem>
);

export default TextAreaFormField;
