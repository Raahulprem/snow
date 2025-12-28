"use client"
import { FormControl, FormDescription, FormItem, FormLabel, FormMessage } from "@/components/atom/form";
import { Input } from "@/components/atom/input";
import React from 'react';


const InputFormField: React.FC<InputFormFieldProps> = ({
  label,
  description,
  placeholder,
  field,
  type,
  accept,
  hidden,
  onChange
}) => (
  <FormItem className="pt-3">
    { hidden ? 
        (<FormLabel className="bg-primary px-4 py-2 cursor-pointer rounded-sm">{label}</FormLabel>) 
        : (
        <FormLabel>{label}</FormLabel>
    )}
    <FormControl>
        <Input
          placeholder={placeholder} 
          type={type}
          accept={accept}
          {...field}
          onChange={
            (e) => {
              if(onChange) {
                onChange(e)
              } else {
                field.onChange(e)
              }
            }
          }
          className= {hidden ? "hidden" : ""}
        />
    </FormControl>
    {description && <FormDescription>{description}</FormDescription>}
    <FormMessage />
  </FormItem>
);

export default InputFormField;
