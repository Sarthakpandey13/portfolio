import type { Meta, StoryObj } from "@storybook/react";
import { Tag } from "./Tag";

const meta: Meta<typeof Tag> = {
  title: "Components/Tag",
  component: Tag,
  args: { children: "Node.js" },
};
export default meta;

type Story = StoryObj<typeof Tag>;

export const Default: Story = {};

export const Group: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", maxWidth: 360 }}>
      {["React", "Next.js", "TypeScript", "Node.js", "AWS", "MySQL"].map((t) => (
        <Tag key={t}>{t}</Tag>
      ))}
    </div>
  ),
};
