import { courses } from "../data/cafe";
import { email, required, useForm } from "../lib/useForm";
import { Button } from "./Button";
import { DemoResult } from "./DemoResult";
import { SelectField, TextField } from "./fields";

export function CourseForm() {
  const { form, field, values, done, submit, reset } = useForm(
    { course: "", name: "", email: "" },
    { course: required("Choose a course"), name: required("Please add your name"), email },
  );
  if (done)
    return (
      <DemoResult title="Demo form: no seat was booked" onReset={reset}>
        In a real café you would now have a place on “{courses.find((c) => c.id === values.course)?.name}”. Nothing was sent or saved.
      </DemoResult>
    );
  return (
    <form ref={form} noValidate onSubmit={submit} className="flex flex-col gap-5 rounded-card bg-white p-6 md:p-8">
      <h3 className="heading-sm">Ask for a seat</h3>
      <SelectField label="Course" {...field("course")}>
        <option value="">Choose a course</option>
        {courses.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </SelectField>
      <TextField label="Name" autoComplete="name" {...field("name")} />
      <TextField label="Email" type="email" autoComplete="email" {...field("email")} />
      <Button type="submit">Ask for a seat</Button>
      <p className="text-[14px] leading-[1.5] text-slate">Demo form: nothing is sent.</p>
    </form>
  );
}
