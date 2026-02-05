import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { FormField } from "./FormField"

const meta: Meta<typeof FormField> = {
  title: "Atoms/FormField",
  component: FormField,
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "select",
      options: ["text", "email", "password"],
    },
    required: { control: "boolean" },
  },
}

export default meta

type Story = StoryObj<typeof FormField>

export const Default: Story = {
  args: {
    id: "email",
    label: "Email",
    type: "email",
    placeholder: "seu@email.com",
    required: true,
  },
}

export const WithError: Story = {
  args: {
    id: "email",
    label: "Email",
    type: "email",
    placeholder: "seu@email.com",
    required: true,
    error: "Email inválido",
  },
}

export const Password: Story = {
  args: {
    id: "password",
    label: "Senha",
    type: "password",
    placeholder: "••••••••",
    required: true,
  },
}
