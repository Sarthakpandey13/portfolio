import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  args: { children: "View Projects" },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary"] },
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = { args: { variant: "primary" } };
export const Secondary: Story = { args: { variant: "secondary", children: "Hire Me" } };

export const SideBySide: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
      <Button variant="primary">View Projects</Button>
      <Button variant="secondary">Hire Me</Button>
    </div>
  ),
};
