import type { Meta, StoryObj } from "@storybook/react";
import { StatCard } from "./StatCard";

const meta: Meta<typeof StatCard> = {
  title: "Components/StatCard",
  component: StatCard,
  args: { number: "2+", label: "Years Experience", sub: "in production" },
};
export default meta;

type Story = StoryObj<typeof StatCard>;

export const Default: Story = {};

export const Grid: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", maxWidth: 480 }}>
      <StatCard number="2+" label="Years Experience" sub="in production" />
      <StatCard number="3" label="Live Products" sub="real users" />
      <StatCard number="1L+" label="Records Processed" sub="VAHAN pipeline" />
    </div>
  ),
};
