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
type Settings = Record<Feature,boolean> & {enabled:boolean;exerciseWidth:number};
const defaults: Settings = {
 enabled: true,
 exerciseWidth: 820,
 donations: true,
 comments: true,
 rewards: true,
 navigation: true,
 footer: true,
 khanmigo: true,
 recommendations: true,
 illustrations: true,
 spacing: true
};
declare const chrome: {runtime:{lastError?:{message?:string}};storage:{local:{get:(key:string,callback:(data:{settings?:Partial<Settings>})=>void)=>void;set:(data:{settings:Settings},callback?:()=>void)=>void};onChanged:{addListener:(callback:(changes:Record<string,{newValue?:Partial<Settings>}>,area:string)=>void)=>void}}};

function normalizeWidth(value:unknown):number {return typeof value==='number'&&Number.isFinite(value)?Math.min(1000,Math.max(560,Math.round(value/20)*20)):820;}
