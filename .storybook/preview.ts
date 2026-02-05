import type { Preview } from "@storybook/nextjs-vite"
import { NextIntlClientProvider } from "next-intl"
import React from "react"
import "../app/globals.css"

import ptMessages from "../messages/pt.json"

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: "todo",
    },
  },
  decorators: [
    (Story) =>
      React.createElement(NextIntlClientProvider, {
        locale: "pt",
        messages: ptMessages,
        children: React.createElement(Story),
      }),
  ],
}

export default preview
