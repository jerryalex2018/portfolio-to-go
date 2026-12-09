import { storySchema, type Story } from "@/schemas/story";

const stories: Story[] = [
  {
    name: "TEST ONE", // TEST ONLY
    role: "TEST ROLE",
    organisation: "TEST ORG",
    quote:
      "This is placeholder text to check the layout. Remove before committing.",
  },
  {
    name: "TEST TWO", // TEST ONLY
    role: "TEST ROLE",
    organisation: "TEST ORG",
    quote:
      "This is placeholder text to check the layout. Remove before committing.",
  },
  {
    name: "TEST THREE", // TEST ONLY
    role: "TEST ROLE",
    organisation: "TEST ORG",
    quote:
      "This is placeholder text to check the layout. Remove before committing.",
  },
];

// Validate at startup, the same way products are validated.
stories.forEach((story) => storySchema.parse(story));

export const userStories = stories;
