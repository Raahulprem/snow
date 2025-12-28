"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/atom/select";
import { FormControl, FormDescription, FormItem, FormLabel, FormMessage } from "@/components/atom/form";


const SelectFormField = ({
  label,
  placeholder = "Select an option",
  description,
  options,
  field,
}: SelectFromFieldProps) => {
  return (
    <FormItem className="pt-3">
      <FormLabel>{label}</FormLabel>
      <FormControl>
        <Select onValueChange={field.onChange} defaultValue={field.value}>
          <SelectTrigger>
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormControl>
      {description && <FormDescription>{description}</FormDescription>}
      <FormMessage />
    </FormItem>
  );
};

export default SelectFormField;
