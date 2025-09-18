import { writable } from 'svelte/store';

export const showModal = writable(false);

export function toggleModal() {
    showModal.update((v) => !v);
}
