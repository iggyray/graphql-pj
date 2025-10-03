import { getJobs } from "./db/jobs.js";
import { getCompany } from "./db/companies.js";

export const resolvers = {
  Query: {
    greeting: () => "hii",
    jobs: async () => await getJobs(),
  },
  Job: {
    date: (job) => toIsoDate(job.createdAt),
    company: async (job) => await getCompany(job.companyId),
  },
};

function toIsoDate(dateStr) {
  return dateStr.slice(0, "yyyy-mm-dd".length);
}

// lesson 3-22: resolver chain - useful explanation of how graphql resolves queries
