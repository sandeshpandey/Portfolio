import { expect, test } from "@playwright/test";
import {
  education,
  experience,
  personal,
  projects,
  skillGroups,
  stats,
} from "../src/data/resume";

test.describe("content integrity", () => {
  test("renders every resume data point", async ({ page }) => {
    await page.goto("/");
    const body = (await page.locator("body").innerText()).toLowerCase();
    const has = (value: string) =>
      expect(body, `missing: ${value}`).toContain(value.toLowerCase());

    has(personal.name);
    has(personal.title);
    has(personal.summary);
    has(personal.email);
    has(personal.phone);
    has(personal.location);
    has(`@${personal.githubHandle}`);
    has(`/in/${personal.linkedinHandle}`);

    for (const stat of stats) {
      has(stat.value);
      has(stat.label);
    }

    for (const project of projects) {
      has(project.name);
      has(project.company);
      has(project.description);
      for (const tag of project.tech) {
        has(tag);
      }
    }

    for (const role of experience) {
      has(role.company);
      has(role.role);
      has(role.period);
      for (const item of role.achievements) {
        has(item);
      }
    }

    for (const group of skillGroups) {
      has(group.category);
      for (const skill of group.skills) {
        has(skill);
      }
    }

    has(education.degree);
    has(education.school);
    has(education.year);

    for (const language of personal.spokenLanguages) {
      has(language);
    }
  });
});
