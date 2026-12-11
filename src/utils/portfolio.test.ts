import test from 'node:test';
import assert from 'node:assert/strict';
import { computeExperienceMonths, loadWasm } from './wasm';
import {
  CONTACT_LINKS,
  EDUCATION,
  EXPERIENCE_ITEMS,
  PROJECTS,
  SKILLS,
  filterProjectsByCategory,
  filterSkillsByCategory,
} from '../data/portfolio';
import {
  SECTION_COLOR_WORLDS,
  computeTiltAngles,
  resolveActiveWorld,
} from './themeEngine';

test('WASM module loads and executes C-equivalent functions deterministically', async () => {
  const wasm = await loadWasm();
  assert.equal(wasm.months_experience(2026, 3, 2026, 6), 3);
  assert.equal(wasm.clamp(-5, 0, 240), 0);
  assert.equal(wasm.clamp(300, 0, 240), 240);
  assert.equal(wasm.grade_stars(906), 5);

  for (const skill of SKILLS) {
    const score = wasm.skill_score(skill.seed, skill.base);
    assert.ok(score >= 60 && score < 100);
  }
});

test('computeExperienceMonths clamps negative values and handles current year', async () => {
  const wasm = await loadWasm();
  assert.equal(computeExperienceMonths(wasm, 2026, 3, new Date('2026-12-10T00:00:00Z')), 9);
  assert.equal(computeExperienceMonths(wasm, 2028, 1, new Date('2026-12-10T00:00:00Z')), 0);
});

test('3D tilt math clamps pointer coordinates and produces symmetric angles', () => {
  const center = computeTiltAngles(0.5, 0.5, 10);
  assert.deepEqual(center, { rx: 0, ry: 0, mx: 50, my: 50 });

  const topRight = computeTiltAngles(1.5, -0.5, 10);
  assert.deepEqual(topRight, { rx: 5, ry: 5, mx: 100, my: 0 });
});

test('dynamic color worlds resolve per section and preset vibe', () => {
  assert.equal(resolveActiveWorld('projects', 'adaptive').name, SECTION_COLOR_WORLDS.projects.name);
  assert.equal(resolveActiveWorld('skills', 'adaptive').name, SECTION_COLOR_WORLDS.skills.name);
  assert.equal(resolveActiveWorld('projects', 'solar').name, SECTION_COLOR_WORLDS.skills.name);
});

test('project, skill, and GDG REVA experience records are accurate', () => {
  const ids = new Set(PROJECTS.map((p) => p.id));
  assert.equal(ids.size, PROJECTS.length);

  const aiProjects = filterProjectsByCategory(PROJECTS, 'AI & Full-Stack');
  assert.ok(aiProjects.some((p) => p.id === 'gyanomirai'));
  assert.ok(aiProjects.every((p) => p.category === 'AI & Full-Stack'));

  const cProjects = filterProjectsByCategory(PROJECTS, 'Systems & C');
  assert.ok(cProjects.some((p) => p.id === '2d-graphics-editor'));

  const leadershipSkills = filterSkillsByCategory(SKILLS, 'Leadership');
  assert.ok(leadershipSkills.length >= 3);

  const currentRole = EXPERIENCE_ITEMS.find((e) => e.current);
  assert.ok(currentRole);
  assert.match(currentRole.organization, /Google Developer Group/i);
  const pastRole = EXPERIENCE_ITEMS.find((e) => e.id === 'aws-reva');
  assert.ok(pastRole && !pastRole.current);

  assert.equal(EDUCATION.length, 3);
  assert.ok(CONTACT_LINKS.some((c) => c.copyable && c.id === 'email'));
});
