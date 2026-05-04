export function getFolderSlug(post) {
    const parts = post.id.split('/');
    parts.pop(); 
    return parts.join('/');
}