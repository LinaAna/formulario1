import { ReactNode } from "react";

type FormSection = {
  title: string;
  children: ReactNode;
};

export default function FormSection({ title, children }: FormSection) {
  return (
    <fieldset>
      <legend>{title}</legend>
      {children}
    </fieldset>
  );
}