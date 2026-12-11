import React from 'react';
export default function Link({href,children,...props}:React.AnchorHTMLAttributes<HTMLAnchorElement>){return <a {...props} href={href} onClick={e=>{e.preventDefault();window.dispatchEvent(new CustomEvent('preview-detail',{detail:{href,label:e.currentTarget.textContent}}))}}>{children}</a>}
