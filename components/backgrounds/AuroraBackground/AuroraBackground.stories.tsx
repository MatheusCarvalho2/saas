import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { AuroraBackground } from "./AuroraBackground"

const meta: Meta<typeof AuroraBackground> = {
  title: "Backgrounds/AuroraBackground",
  component: AuroraBackground,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
}

export default meta

type Story = StoryObj<typeof AuroraBackground>

export const Default: Story = {
  render: () => (
    <div className="h-[400px] w-full">
      <AuroraBackground />
    </div>
  ),
}
