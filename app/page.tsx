"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useForm } from "react-hook-form";
import z from "zod";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const formSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Name must be at least 3 characters long")
    .max(20, "Name must be at most 20 characters long")
    .regex(/^[a-zA-Z\s\u0600-\u06FF]+$/, "Name should only contain letters"),
  email: z.string().trim().email("Invalid email address"),
  companySize: z.enum(["1-10", "11-50", "51-200", "201-500", "500+"], {
    message: "Please, select a company size",
  }),
  subject: z.enum(
    ["pricing", "support", "partnership", "buildingLandingPages", "other"],
    { message: "Please, select a subject" },
  ),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters long")
    .max(500, "Message must be at most 500 characters long"),
});

export default function MyForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      companySize: "" as z.infer<typeof formSchema>["companySize"],
      subject: "" as z.infer<typeof formSchema>["subject"],
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = await response.json();
      if (response.ok) {
        console.log("Form submitted successfully:", data);
        alert(`Success! Your message was sent. ID: ${data.id}`);
        form.reset();
      } else {
        alert("Error submitting the form. Please try again later.");
      }
    } catch (error) {
      console.log("Error sending data:", error);
      alert("Failed to connect to the server.");
    }
  }

  return (
    <>
      <main>
        <section className="bg-linear-to-br from-[#B4436D] to-[#4036A9] min-h-screen pb-20">
          <Image
            src="/images/Logo.svg"
            alt="Logo"
            width={200}
            height={200}
            className="w-auto h-auto pt-5 ml-17"
          />

          <div className=" text-white max-w-xl mx-auto text-center mt-11 pb-3">
            <h1 className="text-[50px] font-semibold">
              Interested in our business pricing?
            </h1>
            <h3 className="text-[17px] sm:text-[25px] mt-4 mb-8 font-semibold ">
              Fill out the form to view details and we’ll contact you as soon as
              possible.
            </h3>
          </div>

          <div className="bg-white/20 max-w-118 lg:max-w-4xl md:max-w-2xl mx-auto rounded-3xl p-6 ">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="grid grid-cols-2 gap-6"
              >
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Name</FormLabel>
                      <FormControl>
                        <Input
                          className="bg-white h-14 rounded-xl"
                          placeholder="Ethan Johnson"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">
                        Company Email
                      </FormLabel>
                      <FormControl>
                        <Input
                          className="bg-white h-14 rounded-xl"
                          placeholder="ethan@johnson.com"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="companySize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Company Size</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full bg-white py-7 rounded-xl text-sm">
                            <SelectValue placeholder="50-100 employees" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel className="text-purple-500">
                              Company Size
                            </SelectLabel>
                            <SelectItem value="1-10">1-10</SelectItem>
                            <SelectItem value="11-50">11-50</SelectItem>
                            <SelectItem value="51-200">51-200</SelectItem>
                            <SelectItem value="201-500">201-500</SelectItem>
                            <SelectItem value="500+">500+</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Subject</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-50 md:w-full bg-white py-7 rounded-xl text-sm">
                            <SelectValue placeholder="Building Landing pages" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel className="text-purple-500">
                              Subject
                            </SelectLabel>
                            <SelectItem value="pricing">Pricing</SelectItem>
                            <SelectItem value="support">Support</SelectItem>
                            <SelectItem value="partnership">
                              Partnership
                            </SelectItem>
                            <SelectItem value="buildingLandingPages">
                              Building Landing pages
                            </SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem className="col-span-2">
                      <div className="flex justify-between items-center">
                        <FormLabel className="text-white">Message</FormLabel>
                        <span className="text-sm text-white">
                          {field.value?.length || 0} / 500
                        </span>
                      </div>
                      <FormControl>
                        <Textarea
                          className="bg-white text-base pt-3 pl-4 min-h-40 resize-none rounded-xl"
                          placeholder="Write your message here..."
                          {...field}
                          maxLength={500}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="col-span-2">
                  <Button
                    type="submit"
                    disabled={form.formState.isSubmitting}
                    className="disabled:opacity-50 py-7 w-full bg-white text-[#4036A9] hover:bg-black hover:text-white font-bold rounded-xl transition-all duration-500"
                  >
                    {form.formState.isSubmitting? 'Sending...' : 'Contact Sales'}
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </section>
      </main>
    </>
  );
}
