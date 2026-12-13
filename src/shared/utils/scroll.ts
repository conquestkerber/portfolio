// Element.scrollIntoView would move Chrome's focus navigation starting point,
// so the first Tab on the page would skip the "Skip to content" link.
export function revealWithin(container: HTMLElement, element: HTMLElement): void {
    const box = container.getBoundingClientRect();
    const rect = element.getBoundingClientRect();
    if (rect.left < box.left) container.scrollLeft -= box.left - rect.left;
    else if (rect.right > box.right) container.scrollLeft += rect.right - box.right;
    if (rect.top < box.top) container.scrollTop -= box.top - rect.top;
    else if (rect.bottom > box.bottom) container.scrollTop += rect.bottom - box.bottom;
}
