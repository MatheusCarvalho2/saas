import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { AccessTemplate } from "./AccessTemplate"

const meta: Meta<typeof AccessTemplate> = {
  title: "Templates/AccessTemplate",
  component: AccessTemplate,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
}

export default meta

type Story = StoryObj<typeof AccessTemplate>

export const Default: Story = {
  args: {},
}

export const WithImage: Story = {
  args: {
    imageSrc: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800",
    imageAlt: "Abstract background",
  },
}
