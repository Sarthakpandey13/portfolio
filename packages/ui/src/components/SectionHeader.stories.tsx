import type { Meta, StoryObj } from "@storybook/react";
import { SectionHeader } from "./SectionHeader";

const meta: Meta<typeof SectionHeader> = {
  title: "Components/SectionHeader",
  component: SectionHeader,
  args: { number: "01", label: "About", title: "I build things that actually ship" },
};
export default meta;

type Story = StoryObj<typeof SectionHeader>;

export const Default: Story = {};

export const WithGradient: Story = {
  args: {
    number: "04",
    label: "Projects",
    title: (
      <>
        Things I've <span className="gradient-text">built</span>
      </>
    ),
  },
};
