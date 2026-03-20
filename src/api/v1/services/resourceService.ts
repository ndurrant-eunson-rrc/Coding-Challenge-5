/**
 * Educational resource interface
 */
export interface Resource {
    id: number;
    title: string;
    type: string;
    url: string;
    description: string;
    createdAt: string;
}

/**
 * Education resource sample data
 */
let resources: Resource[] = [
    {
        id: 1,
        title: "Express.js Guide",
        type: "documentation",
        url: "https://expressjs.com/en/guide",
        description: "Official Express.js documentation",
        createdAt: new Date().toISOString(),
    },
    {
        id: 2,
        title: "TypeScript Basics",
        type: "video",
        url: "https://example.com/ts-basics",
        description: "Introduction to TypeScript",
        createdAt: new Date().toISOString(),
    },
    {
        id: 3,
        title: "REST API Design",
        type: "article",
        url: "https://example.com/rest-design",
        description: "Best practices for REST API design",
        createdAt: new Date().toISOString(),
    },
    {
        id: 4,
        title: "Jest Testing Tutorial",
        type: "tutorial",
        url: "https://example.com/jest-tutorial",
        description: "Complete guide to testing with Jest",
        createdAt: new Date().toISOString(),
    },
];

/**
 * Retrieves a single resource by its ID.
 * @param id - The numeric ID of the resource
 * @returns The matching resource or null if not found
 */
export const getResourceById = (id: number): Resource | null => {
    const resource = resources.find((r) => r.id === id);
    return resource || null;
};

/**
 * Creates a new resource.
 * @param data - Fields required to create a resource
 * @returns The newly created resource
 */
export const createResource = (data: {
    title: string;
    type: string;
    url: string;
    description?: string;
}): Resource => {
    const newResource: Resource = {
        id: resources.length > 0 ? Math.max(...resources.map(r => r.id)) + 1 : 1,
        title: data.title,
        type: data.type,
        url: data.url,
        description: data.description ?? "",
        createdAt: new Date().toISOString(),
    };
    resources.push(newResource);
    return newResource;
};