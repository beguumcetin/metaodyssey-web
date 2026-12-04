/** Inline scripts that run in <head> before first paint. */

export const LANG_STORAGE_KEY = "mo-lang";

/** Applies the saved language so it shows without a flash. */
export const LANG_BOOT_SCRIPT = `try{var l=localStorage.getItem('${LANG_STORAGE_KEY}');if(l==='en'||l==='tr'){document.documentElement.dataset.lang=l;document.documentElement.lang=l}}catch(e){}`;

/** Holds the hero still until the opening plays; released by <Motion>, or after 9 s if scripts fail. */
export const INTRO_BOOT_SCRIPT = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var r=document.documentElement;r.classList.add('intro-on');setTimeout(function(){r.classList.remove('intro-on')},9000)}`;
