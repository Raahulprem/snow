"use client"
import { FormControl, FormItem, FormLabel, FormMessage } from "@/components/atom/form";
import { ToggleGroup, ToggleGroupItem } from "@/components/atom/toggle-group";
import React from 'react';

const ToggleGroupFormField: React.FC<ToggleGroupFieldProps> = ({
  label,
  options,
  field,
}) => (
  <FormItem className="">
    <FormLabel>{label}</FormLabel>
    <FormControl>
      <ToggleGroup
        type="single"
        defaultValue={field.value}
        onValueChange={field.onChange}
        className="grid grid-cols-3 gap-2"
      >
        {options.map((option) => (
          <ToggleGroupItem 
            variant="outline"
            key={option.value} 
            value={option.value}>
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </FormControl>
    <FormMessage />
  </FormItem>
);

export default ToggleGroupFormField;
