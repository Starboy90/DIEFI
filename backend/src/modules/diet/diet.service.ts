import { Prisma } from "@prisma/client";
import { prisma } from "../../config/prisma";
import { HttpError } from "../../utils/http-error";
type ProfileInput = { age:number;heightCm:number;currentWeightKg:number;targetWeightKg?:number;goal:string;goalPace:string;dietType:string;activityLevel:string;allergies:string[];dislikedFoods:string[];preferredCuisines:string[];mealFrequency:number;supplements:string[];planDuration:string };
const templates = [
 {type:"Breakfast",time:"8:00 AM",title:"Moong dal chilla",description:"Lentil pancakes with mint chutney and curd.",ingredients:["Moong dal","Curd","Mint","Cucumber"],portion:"2 medium chillas",calories:360,protein:21,carbs:48,fat:9},
 {type:"Lunch",time:"1:30 PM",title:"Balanced Indian thali",description:"Dal, whole grain roti, seasonal sabzi and salad.",ingredients:["Toor dal","Whole-wheat atta","Seasonal vegetables","Salad"],portion:"1 cup dal, 2 rotis, 1 cup sabzi",calories:520,protein:22,carbs:78,fat:13},
 {type:"Snack",time:"5:00 PM",title:"Roasted chana chaat",description:"Roasted chana with tomato and lemon.",ingredients:["Roasted chana","Tomato","Lemon"],portion:"1 medium bowl",calories:210,protein:11,carbs:32,fat:4},
 {type:"Dinner",time:"8:00 PM",title:"Paneer bhurji & millet roti",description:"Paneer with vegetables and millet roti.",ingredients:["Paneer","Capsicum","Tomato","Bajra roti"],portion:"120 g paneer + 1 roti",calories:440,protein:28,carbs:42,fat:17}
];
export const dietService = {
 async getProfile(userId:string){return prisma.dietProfile.findUnique({where:{userId}});},
 async upsertProfile(userId:string,input:ProfileInput){return prisma.dietProfile.upsert({where:{userId},create:{userId,...input,allergies:input.allergies as Prisma.InputJsonValue,dislikedFoods:input.dislikedFoods as Prisma.InputJsonValue,preferredCuisines:input.preferredCuisines as Prisma.InputJsonValue,supplements:input.supplements as Prisma.InputJsonValue},update:{...input,allergies:input.allergies as Prisma.InputJsonValue,dislikedFoods:input.dislikedFoods as Prisma.InputJsonValue,preferredCuisines:input.preferredCuisines as Prisma.InputJsonValue,supplements:input.supplements as Prisma.InputJsonValue}});},
 async createPlan(userId:string,input:ProfileInput){
   const profile=await this.upsertProfile(userId,input); const count=input.planDuration==="DAILY"?1:input.planDuration==="WEEKLY"?7:28;
   const days=Array.from({length:count},(_,i)=>{const date=new Date();date.setDate(date.getDate()+i);const meals=templates.slice(0,input.mealFrequency<=3?3:4).map((m,j)=>{const excluded=input.allergies.some(a=>m.ingredients.some(item=>item.toLowerCase().includes(a.toLowerCase())));return{...m,id:`${i}-${j}`,title:excluded?"Ingredient-safe alternative needed":m.title,description:excluded?"The original suggestion matched an allergy exclusion. Choose a verified alternative and check labels and cross-contact.":m.description,ingredients:excluded?["Choose a verified allergen-free protein","Vegetables","Suitable whole grain"]:m.ingredients,eaten:false,favorite:false};});return{day:date.toLocaleDateString("en-US",{weekday:"long"}),date:date.toISOString().slice(0,10),meals};});
   const prior=await prisma.dietPlan.findFirst({where:{userId,status:"ACTIVE"},orderBy:{createdAt:"desc"}}); const version=(prior?.version||0)+1;
   if(prior)await prisma.dietPlan.update({where:{id:prior.id},data:{status:"ARCHIVED"}});
   return prisma.dietPlan.create({data:{userId,profileId:profile.id,title:`${input.goal.replaceAll("_"," ")} plan`,duration:input.planDuration,version,planData:{days} as Prisma.InputJsonValue}});
 },
 async getPlan(userId:string,planId:string){const plan=await prisma.dietPlan.findFirst({where:{id:planId,userId},include:{meals:true}});if(!plan)throw new HttpError(404,"Diet plan not found","PLAN_NOT_FOUND");return plan;}
};
