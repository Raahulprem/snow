"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/atom/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/atom/form";
import { Input } from "@/components/atom/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../atom/select";
import { Textarea } from "../atom/textarea";
import { createOrganisation } from "@/services/organisationServices";
import { useRouter } from "next/navigation";

const MAX_FILE_SIZE = 1 * 1024 * 1024; // 1MB
const ACCEPTED_IMAGE_TYPES = ["image/svg", "image/jpeg", "image/png"];

const formSchema = z.object({
  OrganizationName: z.string().min(2, {
    message: "Username must be at least 2 characters.",
  }),
  esp: z.string().refine((value) => value === "GOOGLE" || value === "OUTLOOK", {
    message: "Please select a valid Email Service Provider",
  }),
  desc: z.string().min(10, {
    message: "Description must be at least 10 characters.",
  }),
  logo: z
    .custom<FileList>((files) => files && files.length > 0, {
      message: "Please upload a file",
    })
    .refine((files) => files && files[0]?.size <= MAX_FILE_SIZE, {
      message: `Max file size is 1MB.`,
    })
    .refine((files) => ACCEPTED_IMAGE_TYPES.includes(files[0]?.type || ""), {
      message: "Only .svg, .jpeg formats are supported.",
    })
    .optional(),
});

const CreateNewOrgForm = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      OrganizationName: "",
      esp: undefined,
      desc: "",
      logo: undefined,
    },
  });

  const router = useRouter();

  // const convertToBase64 = (file: File): Promise<string> => {
  //   return new Promise((resolve, reject) => {
  //     const reader = new FileReader();
  //     reader.readAsDataURL(file);
  //     reader.onload = () => resolve(reader.result as string); // Assert as string
  //     reader.onerror = (error) => reject(error);
  //   });
  // };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    console.log(values);
    try {
      const response = await createOrganisation({
        name: values.OrganizationName,
        description: values.desc,
        userId: "1e856d2b-891a-4ae5-b0cb-0778b87e9cd5",
        logo: "",
        mailBoxType: values.esp,
      });
      if (response.status === 201) {
        console.log(response.data);
        router.push("/organisations");
      }
    } catch {
      console.log(`Internal Error occured While creating Organisation`);
    }

    // handleSubmit();
    form.reset({
      esp: undefined,
      OrganizationName: "",
      desc: "",
      logo: undefined,
    });
  };

  return (
    <div className="container mx-auto pt-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="OrganizationName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Organization Name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter Organization Name" {...field} />
                </FormControl>
                <FormDescription></FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="esp"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email Service Provider (ESP)</FormLabel>
                <FormControl>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a ESP" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="GOOGLE">Gmail</SelectItem>
                      <SelectItem value="OUTLOOK">Outlook</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="desc"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Write a short description..."
                    {...field}
                  />
                </FormControl>
                <FormDescription></FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="logo"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Organization Logo</FormLabel>
                <FormControl>
                  <div className="flex justify-between w-1/2 p-4 border rounded-lg">
                    <div className="flex flex-col">
                      <h6>Add Organization Logo</h6>
                      <span className="text-sm text-inactive">
                        Add your brand logo for your organization
                      </span>
                    </div>
                    <Input
                      className="w-1/3"
                      type="file"
                      accept="image/jpeg, image/svg, image/png"
                      onChange={(e) => field.onChange(e.target.files)}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit">Submit</Button>
        </form>
      </Form>
    </div>
  );
};

export default CreateNewOrgForm;
