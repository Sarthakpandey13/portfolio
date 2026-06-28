import type { Meta, StoryObj } from "@storybook/react";
import { MutedBadge } from "./Badge";

const meta: Meta<typeof MutedBadge> = {
  title: "Components/MutedBadge",
  component: MutedBadge,
  args: { children: "Private Project" },
};
export default meta;

type Story = StoryObj<typeof MutedBadge>;

export const Default: Story = {};
