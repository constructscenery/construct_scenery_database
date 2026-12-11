export const usePathname=()=>'/dashboard';
const noop=()=>{};
const router={replace:noop,push:noop,refresh:noop};
export const useRouter=()=>router;
