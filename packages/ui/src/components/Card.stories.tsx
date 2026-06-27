import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
};
export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card style={{ padding: "1.5rem", maxWidth: 320 }}>
      <h3 style={{ color: "var(--heading)", marginBottom: 8 }}>Digital Dekho</h3>
      <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.6 }}>
        Live vehicle RC lookup platform processing ~1 lakh VAHAN records via a
        distributed pipeline.
      </p>
    </Card>
  ),
};
