export interface CategoryRecord {
  categoryID: number;
  name: string;
}

export interface RawProjectRecord {
  propertyID: number;
  categoryID: number;
  propertyName: string;
  propertyType: string;
  description: string;
  mainImagePath: string;
  createdAt: string;
}

export interface ProjectImageItem {
  imagePath: string;
  thumbPath?: string;
  caption?: string;
}

export interface ProjectRecord extends RawProjectRecord {
  slug: string;
  displayTitle: string;
  categoryName: string;
  gallery: ProjectImageItem[];
}

export type ProjectImagesMap = Record<string, ProjectImageItem[]>;

let cachedPromise: Promise<{
  categories: CategoryRecord[];
  projects: ProjectRecord[];
  imagesByProject: ProjectImagesMap;
}> | null = null;

function toSlug(id: number, name: string): string {
  const clean = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${id}-${clean || 'project'}`;
}

function cleanDisplayTitle(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\bbhk\b/gi, 'BHK')
    .replace(/\btenament\b/gi, 'Tenament')
    .replace(/\bmega\b/gi, 'Mega')
    .replace(/\bpremium\b/gi, 'Premium')
    .replace(/\bluxury\b/gi, 'Luxury')
    .replace(/\bcategory\b/gi, 'Category');
}

export function loadPortfolioData() {
  if (cachedPromise) return cachedPromise;

  cachedPromise = Promise.all([
    fetch('/data/categories.json').then((r) => r.json() as Promise<CategoryRecord[]>),
    fetch('/data/projects.json').then((r) => r.json() as Promise<RawProjectRecord[]>),
    fetch('/data/project-images.json').then((r) => r.json() as Promise<ProjectImagesMap>),
  ]).then(([categories, rawProjects, imagesByProject]) => {
    const catMap = new Map(categories.map((c) => [c.categoryID, c.name]));

    const projects: ProjectRecord[] = rawProjects.map((raw) => {
      const gallery = imagesByProject[String(raw.propertyID)] || [];
      return {
        ...raw,
        slug: toSlug(raw.propertyID, raw.propertyName),
        displayTitle: cleanDisplayTitle(raw.propertyName),
        categoryName: catMap.get(raw.categoryID) || 'Architecture',
        gallery: gallery.length > 0 ? gallery : [{ imagePath: raw.mainImagePath }],
      };
    });

    return { categories, projects, imagesByProject };
  });

  return cachedPromise;
}
