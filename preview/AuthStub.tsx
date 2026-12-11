// Fictional identity only, no authentication or network access.
const user={id:'preview-md',full_name:'Demo user',role:'managing_director',email:'',avatar_url:null};
export function useAuth(){return {user,isGuest:false,loading:false,logout:()=>window.dispatchEvent(new CustomEvent('preview-detail',{detail:{label:'Sign out unavailable in preview'}}))}}
