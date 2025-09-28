"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { Database } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  calendar: z.string().optional(),
  locations: z.string().optional(),
  purchases: z.string().optional(),
});

export default function DataSources() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      calendar: "",
      locations: "",
      purchases: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // In a real app, you'd save this to user settings
    console.log(values);
    toast({
      title: "Data Sources Updated",
      description:
        "Your routine information has been saved. Nudges will now be more personalized!",
      className: "bg-primary text-primary-foreground",
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="text-primary" />
          Data Sources
        </CardTitle>
        <CardDescription>
          Manually provide information about your routines to help us generate
          better nudges. The more context, the better the suggestion!
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="calendar"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Daily Schedule / Calendar</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 9am-5pm: Work (Office), 6pm: Gym, 8pm: Dinner at home..."
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    List your typical daily or weekly events.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="locations"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Frequent Locations / GPS</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Home: 123 Main St, Work: 456 Business Ave, Grocery: SuperMart..."
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    List places you visit often, like home, work, or your favorite coffee shop.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="purchases"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Typical Purchase History</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Daily coffee, weekly groceries, monthly clothes shopping..."
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Describe your general shopping habits.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit">Save Preferences</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
