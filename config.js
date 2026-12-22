const env=import.meta.env||{};
const n=Number(env.VITE_RECORDS);
export const APP={key:'hospital-appointment-booking:',records:Number.isInteger(n)&&n>0&&n<=100000?n:5000,cats:["Cardiology", "Dental", "Orthopedic", "General"],stats:["Confirmed", "Waiting", "Completed"],
api:env.VITE_API_URL||'https://api.open-meteo.com/v1/forecast',cities:[['Chennai',13.08,80.27],['Madurai',9.93,78.12],['Coimbatore',11.02,76.96],['Trichy',10.79,78.70]]};