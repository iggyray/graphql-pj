export const resolvers = {
  Query: {
    greeting: () => "hii",
    jobs: () => [
      {
        id: "1",
        title: "title1",
        description: "goo",
      },
      {
        id: "2",
        title: "title2",
        description: "goo",
      },
    ],
  },
};
