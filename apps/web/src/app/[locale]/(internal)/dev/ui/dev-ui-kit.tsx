"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Checkbox,
  CheckboxField,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Form,
  Input,
  Label,
  NumberField,
  PasswordField,
  Progress,
  SelectField,
  Separator,
  SubmitButton,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  TextareaField,
  TextField,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  useFormStore,
} from "@repo/ui";
import { useTheme } from "next-themes";
import { useState } from "react";
import { z } from "zod";

export type DevUiCopy = {
  uiKit: string;
  light: string;
  dark: string;
  tabsLabel: string;
  tabOne: string;
  tabTwo: string;
  openDialog: string;
  dialogTitle: string;
  dialogDescription: string;
  dropdownLabel: string;
  title: string;
  body: string;
  checkboxLabel: string;
};

type DevUiKitProps = {
  copy: DevUiCopy;
};

const demoFormSchema = z.object({
  title: z.string().min(2, "Min 2 characters"),
  body: z.string().min(4, "Min 4 characters"),
  password: z.string().min(6, "Min 6 characters"),
  count: z.number().min(1).max(99),
  role: z.enum(["viewer", "editor", "admin"]),
  agree: z.boolean().refine((value) => value, "Required"),
});

type DemoFormValues = z.infer<typeof demoFormSchema>;

const DemoFormFields = ({ copy }: { copy: DevUiCopy }) => {
  const { form, setFormValues, resetForm } = useFormStore<DemoFormValues>();

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setFormValues({ title: "Preset title", count: 3 })}
        >
          setFormValues
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => resetForm()}>
          resetForm
        </Button>
      </div>
      <TextField control={form.control} name="title" label={copy.title} size={{ base: "sm", md: "lg" }} />
      <TextareaField control={form.control} name="body" label={copy.body} size={{ base: "sm", md: "md" }} />
      <PasswordField control={form.control} name="password" label="Password" size="md" />
      <NumberField control={form.control} name="count" label="Count" size="md" />
      <SelectField
        control={form.control}
        name="role"
        label="Role"
        placeholder="Select role"
        options={[
          { value: "viewer", label: "Viewer" },
          { value: "editor", label: "Editor" },
          { value: "admin", label: "Admin" },
        ]}
      />
      <CheckboxField control={form.control} name="agree" label={copy.checkboxLabel} />
      <SubmitButton>Submit form</SubmitButton>
    </>
  );
};

export const DevUiKit = ({ copy }: DevUiKitProps) => {
  const { setTheme } = useTheme();
  const [isChecked, setIsChecked] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [progress, setProgress] = useState(40);

  const handleCheckedChange = (value: boolean) => {
    setIsChecked(value);
  };

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-6 p-8">
      <h1 className="text-2xl font-semibold">{copy.uiKit}</h1>
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => setTheme("light")}>
          {copy.light}
        </Button>
        <Button variant="outline" onClick={() => setTheme("dark")}>
          {copy.dark}
        </Button>
      </div>
      <Tabs defaultValue="buttons">
        <TabsList aria-label={copy.tabsLabel}>
          <TabsTrigger value="buttons">{copy.tabOne}</TabsTrigger>
          <TabsTrigger value="form">{copy.tabTwo}</TabsTrigger>
          <TabsTrigger value="more">More</TabsTrigger>
        </TabsList>
        <TabsContent value="buttons">
          <Card>
            <CardHeader>
              <CardTitle>{copy.tabOne}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-2">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button size={{ base: "xs", md: "md", lg: "xl" }}>Responsive size</Button>
                <Badge variant="primary">Primary</Badge>
                <Badge variant="success" size="sm">
                  Success
                </Badge>
                <Badge variant="warning" size="sm">
                  Warning
                </Badge>
                <Badge variant="destructive" size="sm">
                  Destructive
                </Badge>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm">
                      Tooltip
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Semantic tooltip</TooltipContent>
                </Tooltip>
                <Switch checked={isChecked} onCheckedChange={handleCheckedChange} aria-label="Demo switch" />
                <Progress value={progress} className="max-w-40" size="md" />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setProgress((value) => (value >= 100 ? 20 : value + 20))}
                >
                  + progress
                </Button>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">{copy.openDialog}</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{copy.dialogTitle}</DialogTitle>
                    <DialogDescription>{copy.dialogDescription}</DialogDescription>
                  </DialogHeader>
                </DialogContent>
              </Dialog>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="secondary">{copy.dropdownLabel}</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onSelect={() => setTheme("light")}>{copy.light}</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setTheme("dark")}>{copy.dark}</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="form">
          <Card>
            <CardHeader>
              <CardTitle>{copy.tabTwo}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <Form
                schema={demoFormSchema}
                defaultValues={{
                  title: "",
                  body: "",
                  password: "",
                  count: 1,
                  role: "viewer",
                  agree: false,
                }}
                onSubmit={() => undefined}
              >
                <DemoFormFields copy={copy} />
              </Form>
              <Separator />
              <div className="flex flex-col gap-3">
                <Label htmlFor="sample">{copy.title}</Label>
                <Input id="sample" placeholder={copy.title} size={{ base: "sm", md: "lg" }} />
                <Label htmlFor="sample-body">{copy.body}</Label>
                <Textarea id="sample-body" placeholder={copy.body} />
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="tokens"
                    checked={isChecked}
                    onCheckedChange={(value) => handleCheckedChange(value === true)}
                  />
                  <Label htmlFor="tokens">{copy.checkboxLabel}</Label>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="more">
          <Card>
            <CardHeader>
              <CardTitle>Collapse / Accordion</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <Collapsible open={isOpen} onOpenChange={setIsOpen}>
                <CollapsibleTrigger asChild>
                  <Button variant="outline" size="sm" aria-expanded={isOpen}>
                    Toggle collapse
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-2 rounded-md border border-border p-3 text-sm text-muted-foreground">
                  Collapsible content using semantic tokens.
                </CollapsibleContent>
              </Collapsible>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Accordion one</AccordionTrigger>
                  <AccordionContent>First panel content.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Accordion two</AccordionTrigger>
                  <AccordionContent>Second panel content.</AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  );
};
