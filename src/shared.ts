const features = [
 ['donations','Donation banners','Remove fundraising appeals'],
 ['comments','Comments & discussions','Hide discussion panels'],
 ['rewards','Energy points & badges','Reduce gamification'],
 ['navigation','Header & navigation','Hide the global header; keep lesson navigation'],
 ['footer','Footer','Remove the global footer'],
 ['khanmigo','Khanmigo prompts','Hide optional AI promotions'],
 ['recommendations','Recommendations','Hide optional suggested content'],
 ['illustrations','Decorative illustrations','Hide explicitly decorative images'],
 ['spacing','Excessive whitespace','Reduce oversized vertical spacing']
] as const;
type Feature = typeof features[number][0];
type Settings = Record<Feature,boolean> & {enabled:boolean};
const defaults = Object.assign({enabled:true},Object.fromEntries(features.map(([key])=>[key,true]))) as Settings;
declare const chrome: {runtime:{lastError?:{message?:string}};storage:{local:{get:(key:string,callback:(data:{settings?:Partial<Settings>})=>void)=>void;set:(data:{settings:Settings},callback?:()=>void)=>void};onChanged:{addListener:(callback:(changes:Record<string,{newValue?:Partial<Settings>}>,area:string)=>void)=>void}}};
