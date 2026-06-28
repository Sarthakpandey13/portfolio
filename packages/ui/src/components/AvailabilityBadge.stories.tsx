import type { Meta, StoryObj } from "@storybook/react";
import { AvailabilityBadge } from "./Badge";

const meta: Meta<typeof AvailabilityBadge> = {
  title: "Components/AvailabilityBadge",
  component: AvailabilityBadge,
  args: { children: "Open to work" },
};
export default meta;

type Story = StoryObj<typeof AvailabilityBadge>;

export const Default: Story = {};
