import type { Meta, StoryObj } from "@storybook/react";
import { LiveBadge, MutedBadge, AvailabilityBadge } from "./Badge";

const meta: Meta = {
  title: "Components/Badge",
};
export default meta;

type Story = StoryObj;

export const Live: Story = { render: () => <LiveBadge /> };
export const Muted: Story = { render: () => <MutedBadge>Private Project</MutedBadge> };
export const Availability: Story = { render: () => <AvailabilityBadge /> };

export const All: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
      <LiveBadge />
      <MutedBadge>Private Project</MutedBadge>
      <AvailabilityBadge />
    </div>
  ),
};
