import { describe, expect, it } from "vitest";
import type { Project } from "../data/projects";
import { projects } from "../data/projects";
import { partitionArchived, resolveSuccessor } from "./projects";

const project = (id: string, extra: Partial<Project> = {}): Project => ({
  id,
  title: id,
  description: "",
  startDate: "2026-01",
  ...extra,
});

describe("resolveSuccessor", () => {
  const next = project("next");
  const old = project("old", { archived: true, supersededBy: "next" });

  it("returns the project it's superseded by", () => {
    expect(resolveSuccessor(old, [old, next])).toBe(next);
  });

  it("returns undefined without supersededBy", () => {
    expect(resolveSuccessor(next, [old, next])).toBeUndefined();
  });

  it("ignores a drafted successor", () => {
    const drafted = project("next", { draft: true });
    expect(resolveSuccessor(old, [old, drafted])).toBeUndefined();
  });
});

describe("partitionArchived", () => {
  it("splits published projects and drops drafts", () => {
    const a = project("a");
    const b = project("b", { archived: true });
    const c = project("c", { draft: true });
    expect(partitionArchived([a, b, c])).toEqual({
      active: [a],
      archived: [b],
    });
  });
});

describe("projects data", () => {
  it("only archived projects set supersededBy, to a published project", () => {
    for (const p of projects.filter((p) => p.supersededBy)) {
      expect(p.archived, p.id).toBe(true);
      expect(resolveSuccessor(p, projects), p.id).toBeDefined();
    }
  });
});
