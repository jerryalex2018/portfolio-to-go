import { storySchema, type Story } from "@/schemas/story";

const stories: Story[] = [];

stories.forEach((story) => storySchema.parse(story));

export const userStories = stories;
