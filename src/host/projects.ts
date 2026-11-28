import { PATHS } from './paths';
import fs from 'fs/promises';
import path from 'path';

export interface Project {
  id: string;
  name: string;
  path: string;
  createdAt: string;
}

async function loadProjects(): Promise<Project[]> {
  try {
    const raw = await fs.readFile(PATHS.projects, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function saveProjects(projects: Project[]): Promise<void> {
  await fs.mkdir(path.dirname(PATHS.projects), { recursive: true });
  await fs.writeFile(PATHS.projects, JSON.stringify(projects, null, 2));
}

export async function listProjects(): Promise<Project[]> {
  return loadProjects();
}

export async function addProject(folderPath: string): Promise<Project> {
  const projects = await loadProjects();
  const project: Project = {
    id: Date.now().toString(),
    name: path.basename(folderPath),
    path: folderPath,
    createdAt: new Date().toISOString(),
  };
  projects.push(project);
  await saveProjects(projects);
  return project;
}

export async function removeProject(id: string): Promise<void> {
  const projects = await loadProjects();
  const filtered = projects.filter(p => p.id !== id);
  await saveProjects(filtered);
}
