import { Meta, StoryObj } from "@storybook/nextjs";
import { Select } from "./Select";

const meta: Meta<typeof Select> = {
	title: "Select",
	component: Select,
	args: {
		children: (
			<>
				<option>lorem</option>
				<option>ipsum</option>
				<option>dolor</option>
			</>
		),
	},
};

export default meta;

type Story = StoryObj<typeof Select>;

export const Default: Story = {
	args: {
		variant: "default",
	},
};

export const Purple: Story = {
	args: {
		variant: "purple",
	},
};
