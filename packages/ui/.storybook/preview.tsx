import * as React from "react";
import type { Preview } from "@storybook/react";
import "../src/styles.css";

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
  },
  globalTypes: {
    theme: {
      description: "Design system theme",
      defaultValue: "dark",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "dark", title: "Dark" },
          { value: "light", title: "Light" },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = (context.globals.theme as string) ?? "dark";
      return (
        <div
          data-theme={theme}
          style={{
            background: "var(--bg)",
            color: "var(--text)",
            minHeight: "100vh",
            padding: "2.5rem",
            fontFamily: "Inter, system-ui, sans-serif",
          }}
        >
          <Story />
        </div>
      );
    },
  ],
};

export default preview;
