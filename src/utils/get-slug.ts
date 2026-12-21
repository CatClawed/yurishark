export function getFolderSlug(post: { id: string }): string {
    const parts = post.id.split('/');
    parts.pop(); 
    return parts.join('/');
}