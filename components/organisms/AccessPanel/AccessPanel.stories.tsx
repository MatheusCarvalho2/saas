import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { AccessPanel } from "./AccessPanel"

const meta: Meta<typeof AccessPanel> = {
  title: "Organisms/AccessPanel",
  component: AccessPanel,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
}

export default meta

type Story = StoryObj<typeof AccessPanel>

export const Default: Story = {
  render: () => (
    <div className="w-full max-w-md">
      <AccessPanel />
    </div>
  ),
}
