 interface SkillRecord {
    id: string
    title: string
    description: string
    slug: string
    category: string[]
    installCommand: string
    createdAt: string | null
    authorId: string | null
    authorEmail: string | null
 }