import type { Meta, StoryObj } from "@storybook/react";
import { LiveBadge } from "./Badge";

const meta: Meta<typeof LiveBadge> = {
  title: "Components/LiveBadge",
  component: LiveBadge,
  args: { children: "Live" },
};
export default meta;

type Story = StoryObj<typeof LiveBadge>;

export const Default: Story = {};
export const CustomLabel: Story = { args: { children: "Production" } };
